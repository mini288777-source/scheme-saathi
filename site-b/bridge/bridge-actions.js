// Shared public reads exposed to other agent sites through Paperwork Desk's action bridge.
// Runs in a hidden frame on Site B's origin with NO access to any visitor's page state.
import { loadRequirements, getSchemeList, findSchemeRequirements } from "../requirements-store.js";

class BridgeActions {
  // Public checklist data already visible on Paperwork Desk's public page.
  // Approved for "*" so any agentic site can reuse Paperwork Desk.
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register({
      name: "get_state",
      description:
        "Read the list of schemes covered by Paperwork Desk (id, name, ministry, source_url, last_verified) and the disclaimer. Returns public data only.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: async () => {
        const data = await loadRequirements();
        return {
          ok: true,
          disclaimer: data.disclaimer,
          last_verified: data.last_verified,
          schemes: getSchemeList(data),
        };
      },
    });

    actions.register({
      name: "get_requirements",
      description:
        "Look up the required documents, where_to_apply official URL, application steps, source_url, and last_verified date for one Indian government scheme. Takes only scheme_id; never pass personal details.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {
          scheme_id: {
            type: "string",
            description:
              "Scheme identifier such as pm-kisan, pm-jay, pmuy, apy, pmmy, pmjdy, ssy, or pmay-g.",
            minLength: 1,
            maxLength: 40,
          },
        },
        required: ["scheme_id"],
        additionalProperties: false,
      },
      execute: async (args) => {
        const data = await loadRequirements();
        return findSchemeRequirements(data, args?.scheme_id);
      },
    });
  }
}

export const registerActions = BridgeActions.registerActions;
