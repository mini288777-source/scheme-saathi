// Boots the Paperwork Desk browser runtime assistant.
import { boot } from "./runtime/index.js";

const GREETING =
  "Ask me which documents and official steps you need for any listed Indian government scheme. Do not share personal details here.";

export class AssistantMount {
  static async start() {
    const statusEl = document.getElementById("assistant-status");
    const root = document.getElementById("agent-app");
    if (!root) return null;
    try {
      const originUrl = new URL("./", import.meta.url).href;
      const sandboxWorkerUrl = new URL("./runtime/sandbox-worker.js", import.meta.url).href;
      const handle = await boot("#agent-app", { originUrl, sandboxWorkerUrl });
      if (handle?.engine) {
        handle.engine.defaultGreeting = GREETING;
      }
      window.__nsweb = handle;
      if (statusEl) statusEl.textContent = "Assistant ready (add your own LLM key in ⚙ AI model settings).";
      return handle;
    } catch (err) {
      console.error("Assistant failed to start:", err);
      if (statusEl) {
        statusEl.textContent =
          "The assistant could not load. You can still browse all document checklists on this page.";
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
