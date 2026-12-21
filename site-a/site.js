// Boots Scheme Saathi's browser runtime assistant and connects the real ActivityPanel.
import { boot } from "./runtime/index.js";
import { ActivityPanel } from "./activity.js";

const GREETING =
  "Welcome to Scheme Saathi. Fill your profile above (it stays in this browser) or tell me about yourself, and I can explain which schemes match the verified rules. When you ask what documents to carry, I can ask Paperwork Desk (after you approve on the consent card) without sharing your personal details.";

export class AssistantMount {
  static async start() {
    const statusEl = document.getElementById("assistant-status");
    const root = document.getElementById("agent-app");
    if (!root) return null;
    try {
      const originUrl = new URL("./", import.meta.url).href;
      const sandboxWorkerUrl = new URL("./runtime/sandbox-worker.js", import.meta.url).href;
      const handle = await boot("#agent-app", { originUrl, sandboxWorkerUrl });
      window.__nsweb = handle;

      if (handle?.engine) {
        handle.engine.defaultGreeting = GREETING;
        ActivityPanel.attach(handle.engine);

        // Wrap onConsent to observe real consent requested / approved / declined events.
        const origOnConsent = handle.engine.onConsent?.bind(handle.engine);
        if (origOnConsent) {
          handle.engine.onConsent = async (req) => {
            ActivityPanel.recordConsentRequested(req);
            const decision = await origOnConsent(req);
            ActivityPanel.recordConsentDecision(req, decision);
            return decision;
          };
        }
      }

      if (statusEl) {
        statusEl.textContent = "Assistant ready (add your own LLM key in ⚙ AI model settings).";
      }
      return handle;
    } catch (err) {
      console.error("Assistant failed to start:", err);
      if (statusEl) {
        statusEl.textContent =
          "The assistant could not load. You can still use the local profile form, screening results, and checklist export.";
      }
      return null;
    }
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    void AssistantMount.start();
  });
}
