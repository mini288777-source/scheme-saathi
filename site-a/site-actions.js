// Site actions registered for Scheme Saathi (all local, reversible — zero irreversible actions).
import { SaathiApp } from "./app.js";

export function registerActions(actions) {
  actions.register({
    name: "get_state",
    description:
      "Read the visitor's local profile, shortlisted scheme IDs, last screening counts, today's date, disclaimer, and the visible link to Paperwork Desk. Call this before referencing profile or links.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    execute: () => SaathiApp.page.getState(),
  });

  actions.register({
    name: "set_profile",
    description:
      "Update the visitor's local screening profile in this browser (only when the visitor asks or provides details). Invalid fields return ok:false with reason.",
    effect: "write",
    inputSchema: {
      type: "object",
      properties: {
        age: { type: "integer", minimum: 0, maximum: 120, description: "Visitor age in years." },
        state: { type: "string", maxLength: 60, description: "Indian state or UT name." },
        occupation: {
          type: "string",
          enum: [
            "farmer",
            "student",
            "entrepreneur",
            "self_employed",
            "salaried",
            "street_vendor",
            "artisan",
            "casual_labour",
            "unemployed",
            "homemaker",
            "senior_citizen",
          ],
          description: "Primary occupation.",
        },
        income_band: {
          type: "string",
          enum: ["under_1l", "1l_to_2_5l", "2_5l_to_5l", "5l_to_8l", "above_8l"],
          description: "Annual household income band.",
        },
        category: {
          type: "string",
          enum: ["general", "obc", "sc", "st", "ews"],
          description: "Social category.",
        },
        gender: {
          type: "string",
          enum: ["female", "male", "other", "prefer_not_to_say"],
          description: "Gender.",
        },
      },
      additionalProperties: false,
    },
    execute: (args) => SaathiApp.page.setProfile(args || {}),
  });

  actions.register({
    name: "screen_schemes",
    description:
      "Run the deterministic JS eligibility rules over the verified dataset using the current local profile (changes no page state). Returns eligible, maybe, and not_eligible schemes with the exact deciding rule.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    execute: async () => SaathiApp.page.screenSchemes(),
  });

  actions.register({
    name: "get_scheme",
    description:
      "Read full details for one scheme: benefit_summary, ministry, rule_notes, source_url, last_verified, and needs_human_check.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: {
        scheme_id: {
          type: "string",
          minLength: 1,
          maxLength: 40,
          description: "Scheme ID such as pm-kisan, pm-jay, pmuy, apy, pmmy, pmjdy, ssy, or pmay-g.",
        },
      },
      required: ["scheme_id"],
      additionalProperties: false,
    },
    execute: async (args) => SaathiApp.page.getScheme(args?.scheme_id),
  });

  actions.register({
    name: "shortlist_scheme",
    description:
      "Add a scheme to the visitor's local shortlist in this browser. Call only when the visitor asks to shortlist or save a scheme.",
    effect: "write",
    inputSchema: {
      type: "object",
      properties: {
        scheme_id: {
          type: "string",
          minLength: 1,
          maxLength: 40,
          description: "Scheme ID to shortlist.",
        },
      },
      required: ["scheme_id"],
      additionalProperties: false,
    },
    execute: (args) => SaathiApp.page.shortlistScheme(args?.scheme_id),
  });

  actions.register({
    name: "unshortlist_scheme",
    description:
      "Remove a scheme from the visitor's local shortlist. Call only when the visitor asks to remove it.",
    effect: "write",
    inputSchema: {
      type: "object",
      properties: {
        scheme_id: {
          type: "string",
          minLength: 1,
          maxLength: 40,
          description: "Scheme ID to remove from shortlist.",
        },
      },
      required: ["scheme_id"],
      additionalProperties: false,
    },
    execute: (args) => SaathiApp.page.unshortlistScheme(args?.scheme_id),
  });

  actions.register({
    name: "export_checklist",
    description:
      "Build a plain-text personal checklist locally from the visitor's shortlist and any optional document notes. No network call.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: {
        notes: {
          type: "string",
          maxLength: 2000,
          description: "Optional document notes pasted from Paperwork Desk.",
        },
      },
      additionalProperties: false,
    },
    execute: (args) => SaathiApp.page.exportChecklist(args?.notes || ""),
  });
}
