// Local site actions for Paperwork Desk's own page.
import { DeskApp } from "./app.js";

export function registerActions(actions) {
  actions.register({
    name: "get_state",
    description:
      "Read the list of Indian government schemes available in Paperwork Desk (id, name, ministry, source_url, last_verified) and the disclaimer. Changes nothing.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    execute: () => DeskApp.page.getState(),
  });

  actions.register({
    name: "get_requirements",
    description:
      "Look up the required documents, where_to_apply official URL, application steps, source_url, and last_verified date for one scheme. Takes only scheme_id; never pass personal details.",
    effect: "read",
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
    execute: async (args) => DeskApp.page.getRequirements(args?.scheme_id),
  });
}
