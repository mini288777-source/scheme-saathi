import { loadRequirements, getSchemeList, findSchemeRequirements } from "./requirements-store.js";
import { isAllowedOfficialUrl } from "./url-safety.js";

export class DeskApp {
  static data = null;
  static selectedId = null;

  static page = {
    async init() {
      DeskApp.data = await loadRequirements();
      if (!DeskApp.selectedId && DeskApp.data.schemes.length > 0) {
        DeskApp.selectedId = DeskApp.data.schemes[0].id;
      }
      DeskApp.render();
      DeskApp.bindEvents();
    },

    getState() {
      if (!DeskApp.data) {
        return {
          ok: true,
          disclaimer: "Information only. Confirm on the official site before applying.",
          last_verified: null,
          schemes: [],
          selected_scheme_id: null,
        };
      }
      return {
        ok: true,
        disclaimer: DeskApp.data.disclaimer,
        last_verified: DeskApp.data.last_verified,
        selected_scheme_id: DeskApp.selectedId,
        schemes: getSchemeList(DeskApp.data),
      };
    },

    async getRequirements(schemeId) {
      if (!DeskApp.data) {
        DeskApp.data = await loadRequirements();
      }
      return findSchemeRequirements(DeskApp.data, schemeId);
    },
  };

  static render(filterText = "") {
    if (typeof document === "undefined" || !DeskApp.data) return;
    const listEl = document.getElementById("scheme-list");
    const detailEl = document.getElementById("scheme-detail");
    const q = filterText.trim().toLowerCase();

    const filtered = DeskApp.data.schemes.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.ministry.toLowerCase().includes(q)
    );

    if (listEl) {
      listEl.replaceChildren();
      if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.className = "muted";
        empty.textContent = "No schemes match your search.";
        listEl.appendChild(empty);
      } else {
        for (const scheme of filtered) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "scheme-tab" + (scheme.id === DeskApp.selectedId ? " active" : "");
          btn.setAttribute("aria-pressed", String(scheme.id === DeskApp.selectedId));
          const title = document.createElement("strong");
          title.textContent = scheme.name;
          const meta = document.createElement("span");
          meta.className = "tab-meta";
          meta.textContent = scheme.ministry;
          btn.append(title, meta);
          btn.addEventListener("click", () => {
            DeskApp.selectedId = scheme.id;
            DeskApp.render(document.getElementById("search-input")?.value || "");
          });
          listEl.appendChild(btn);
        }
      }
    }

    if (detailEl) {
      detailEl.replaceChildren();
      const selected =
        DeskApp.data.schemes.find((s) => s.id === DeskApp.selectedId) || filtered[0] || null;
      if (!selected) {
        const p = document.createElement("p");
        p.className = "muted";
        p.textContent = "Select a scheme to view its document checklist.";
        detailEl.appendChild(p);
        return;
      }

      const header = document.createElement("div");
      header.className = "detail-head";
      const h = document.createElement("h3");
      h.textContent = selected.name;
      const badgeRow = document.createElement("p");
      badgeRow.className = "meta-line";
      badgeRow.textContent = `${selected.ministry} · Last verified: ${selected.last_verified}`;
      header.append(h, badgeRow);

      if (selected.needs_human_check) {
        const note = document.createElement("p");
        note.className = "notice";
        note.textContent =
          "Note: Some rules or documents vary by state, lender, or household category. Confirm on the official portal before applying.";
        header.appendChild(note);
      }

      const docsHeading = document.createElement("h4");
      docsHeading.textContent = "Required documents";
      const ul = document.createElement("ul");
      ul.className = "doc-list";
      for (const doc of selected.documents) {
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.textContent = doc.name;
        const span = document.createElement("span");
        span.textContent = ` — ${doc.note}`;
        li.append(strong, span);
        ul.appendChild(li);
      }

      const stepsHeading = document.createElement("h4");
      stepsHeading.textContent = "How to apply";
      const ol = document.createElement("ol");
      ol.className = "step-list";
      for (const step of selected.steps) {
        const li = document.createElement("li");
        li.textContent = step;
        ol.appendChild(li);
      }

      const links = document.createElement("div");
      links.className = "source-links";
      if (isAllowedOfficialUrl(selected.where_to_apply)) {
        const applyLink = document.createElement("a");
        applyLink.href = selected.where_to_apply;
        applyLink.target = "_blank";
        applyLink.rel = "noopener noreferrer";
        applyLink.textContent = `Official apply portal: ${selected.where_to_apply}`;
        links.appendChild(applyLink);
      }
      if (isAllowedOfficialUrl(selected.source_url)) {
        const srcLink = document.createElement("a");
        srcLink.href = selected.source_url;
        srcLink.target = "_blank";
        srcLink.rel = "noopener noreferrer";
        srcLink.textContent = `Scheme source: ${selected.source_url}`;
        links.appendChild(srcLink);
      }

      const disc = document.createElement("p");
      disc.className = "disclaimer";
      disc.textContent = DeskApp.data.disclaimer;

      detailEl.append(header, docsHeading, ul, stepsHeading, ol, links, disc);
    }
  }

  static bindEvents() {
    if (typeof document === "undefined") return;
    const search = document.getElementById("search-input");
    if (search) {
      search.addEventListener("input", (e) => DeskApp.render(e.target.value));
    }
    const copyBtn = document.getElementById("copy-snippet-btn");
    const snippetEl = document.getElementById("reuse-snippet");
    const netUrlEl = document.getElementById("network-url-display");
    const manifestUrlEl = document.getElementById("manifest-url-display");

    const baseUrl = new URL("./", location.href).href;
    const networkUrl = `${baseUrl}paperwork_desk`;
    const manifestUrl = `${baseUrl}agent-manifest.json`;

    if (netUrlEl) netUrlEl.textContent = networkUrl;
    if (manifestUrlEl) manifestUrlEl.textContent = manifestUrl;
    if (snippetEl) {
      snippetEl.textContent = JSON.stringify(
        {
          link_labels: { [networkUrl]: "Paperwork Desk" },
          allowed_peers: [location.origin],
          agent_tools_entry: networkUrl,
        },
        null,
        2
      );
    }
    if (copyBtn && snippetEl) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(snippetEl.textContent);
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy snippet";
          }, 1800);
        } catch {
          copyBtn.textContent = "Select & copy manually";
        }
      });
    }
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    DeskApp.page.init().catch((err) => {
      console.error("Failed to initialize Paperwork Desk:", err);
      const detailEl = document.getElementById("scheme-detail");
      if (detailEl) {
        detailEl.textContent = "Could not load scheme requirements. Please refresh the page.";
      }
    });
  });
}
