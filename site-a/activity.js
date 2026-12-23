// Live network activity panel driven strictly by real TraceBus events and consent callbacks.
// Never invents or simulates events.

const NODE_IDS = {
  saathi_front: "node-saathi-front",
  eligibility_specialist: "node-eligibility-specialist",
  paperwork_desk: "node-paperwork-desk",
};

const EDGE_IDS = {
  specialist: "edge-front-specialist",
  partner: "edge-front-partner",
};

function clearActiveClasses() {
  if (typeof document === "undefined") return;
  for (const id of Object.values(NODE_IDS)) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active", "error", "declined");
  }
  for (const id of Object.values(EDGE_IDS)) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active", "error");
  }
}

function setNodeState(nodeKey, stateClass) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(NODE_IDS[nodeKey]);
  if (!el) return;
  el.classList.remove("active", "error", "declined");
  if (stateClass) el.classList.add(stateClass);
}

function setEdgeState(edgeKey, stateClass) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(EDGE_IDS[edgeKey]);
  if (!el) return;
  el.classList.remove("active", "error");
  if (stateClass) el.classList.add(stateClass);
}

function formatTime(wallMs) {
  const d = new Date(wallMs || Date.now());
  return d.toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export class ActivityPanel {
  static events = [];

  static append(kind, label, detail = "", wallMs = Date.now()) {
    const entry = { kind, label, detail, time: formatTime(wallMs) };
    ActivityPanel.events.push(entry);
    if (typeof document === "undefined") return;

    const list = document.getElementById("activity-timeline");
    const empty = document.getElementById("activity-empty");
    if (empty) empty.hidden = true;
    if (!list) return;

    const li = document.createElement("li");
    li.className = `timeline-item timeline-${kind}`;

    const timeEl = document.createElement("span");
    timeEl.className = "timeline-time";
    timeEl.textContent = entry.time;

    const bodyEl = document.createElement("span");
    bodyEl.className = "timeline-body";
    const strong = document.createElement("strong");
    strong.textContent = label;
    bodyEl.appendChild(strong);
    if (detail) {
      const span = document.createElement("span");
      span.className = "timeline-detail";
      span.textContent = ` — ${detail}`;
      bodyEl.appendChild(span);
    }

    li.append(timeEl, bodyEl);
    list.prepend(li);
  }

  static attach(engine) {
    if (!engine?.trace) return;

    const clearBtn = typeof document !== "undefined" ? document.getElementById("activity-clear-btn") : null;
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        ActivityPanel.events = [];
        clearActiveClasses();
        const list = document.getElementById("activity-timeline");
        const empty = document.getElementById("activity-empty");
        if (list) list.replaceChildren();
        if (empty) empty.hidden = false;
      });
    }

    engine.trace.addEventListener("event", (customEvent) => {
      const ev = customEvent.detail;
      if (!ev) return;

      if (ev.phase === "start" && ev.kind === "run") {
        clearActiveClasses();
        ActivityPanel.append("run", "Turn started", "Running inside your browser", ev.wall);
        return;
      }

      if (ev.phase === "start" && ev.kind === "agent") {
        const isPartner = ev.network && ev.network !== "scheme_saathi";
        if (isPartner) {
          setNodeState("paperwork_desk", "active");
          setEdgeState("partner", "active");
          ActivityPanel.append("partner", `Partner agent started: ${ev.agent}`, `network: ${ev.network}`, ev.wall);
        } else if (ev.agent === "eligibility_specialist") {
          setNodeState("eligibility_specialist", "active");
          setEdgeState("specialist", "active");
          ActivityPanel.append("agent", "eligibility_specialist started", "Explaining deterministic rules", ev.wall);
        } else if (ev.agent === "saathi_front") {
          setNodeState("saathi_front", "active");
          ActivityPanel.append("agent", "saathi_front started", "Coordinating your request", ev.wall);
        } else {
          ActivityPanel.append("agent", `Agent started: ${ev.agent}`, ev.network || "", ev.wall);
        }
        return;
      }

      if (ev.phase === "start" && ev.kind === "tool") {
        const isPartnerCall = ev.toolKind === "remote network" || ev.toolKind === "linked network" || String(ev.tool || "").includes("paperwork_desk");
        if (isPartnerCall) {
          setEdgeState("partner", "active");
          ActivityPanel.append("partner", `Calling partner: ${ev.tool}`, "Awaiting consent / response", ev.wall);
        } else if (ev.tool === "eligibility_specialist") {
          setEdgeState("specialist", "active");
          ActivityPanel.append("agent", "Delegating to eligibility_specialist", "", ev.wall);
        } else {
          ActivityPanel.append("tool", `Tool call: ${ev.tool}`, ev.toolKind || "local", ev.wall);
        }
        return;
      }

      if (ev.phase === "end" && ev.kind === "tool") {
        if (ev.status === "error") {
          const errStr = String(ev.error || "Unknown error");
          const isTimeout = /timeout|deadline|90/i.test(errStr);
          const isRateLimit = /429|rate limit|quota/i.test(errStr);
          const isUnreachable = /failed to fetch|networkerror|unreachable/i.test(errStr);
          const prefix = isTimeout
            ? `Timeout: ${ev.tool}`
            : isRateLimit
            ? `Rate limit: ${ev.tool}`
            : isUnreachable
            ? `Partner unreachable: ${ev.tool}`
            : `Tool failed: ${ev.tool}`;
          ActivityPanel.append("error", prefix, errStr.slice(0, 140), ev.wall);
          if (String(ev.tool || "").includes("paperwork_desk")) {
            setNodeState("paperwork_desk", "error");
            setEdgeState("partner", "error");
          }
        } else {
          ActivityPanel.append("ok", `Tool finished: ${ev.tool}`, "", ev.wall);
        }
        return;
      }

      if (ev.phase === "end" && ev.kind === "run") {
        if (ev.status === "error") {
          ActivityPanel.append("error", "Turn failed", String(ev.error || "").slice(0, 140), ev.wall);
        } else {
          ActivityPanel.append("ok", "Turn completed", `${Math.round(ev.durationMs || 0)} ms`, ev.wall);
        }
      }
    });
  }

  static recordConsentRequested(req) {
    setNodeState("paperwork_desk", "active");
    setEdgeState("partner", "active");
    ActivityPanel.append(
      "consent",
      `Consent requested for ${req.peerLabel || req.peerOrigin}`,
      `Host: ${req.peerOrigin} · Request: "${String(req.requestText || "").slice(0, 140)}"`
    );
  }

  static recordConsentDecision(req, decision) {
    if (decision === "decline") {
      setNodeState("paperwork_desk", "declined");
      setEdgeState("partner", "error");
      ActivityPanel.append(
        "declined",
        `Consent declined for ${req.peerLabel || req.peerOrigin}`,
        "Nothing was sent to the partner origin."
      );
    } else {
      ActivityPanel.append(
        "ok",
        decision === "always" ? `Consent allowed (session): ${req.peerOrigin}` : `Consent approved: ${req.peerOrigin}`,
        "Partner network will load and run inside your browser."
      );
    }
  }
}
