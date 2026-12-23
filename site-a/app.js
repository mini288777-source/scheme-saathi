import { loadSchemesData } from "./schemes-store.js";
import { isAllowedOfficialUrl } from "./url-safety.js";
import {
  validateProfile,
  screenAllSchemes,
  buildLocalChecklist,
  ALLOWED_OCCUPATIONS,
  ALLOWED_INCOME_BANDS,
  ALLOWED_CATEGORIES,
  ALLOWED_GENDERS,
} from "./screening.js";

const OCCUPATION_LABELS = {
  farmer: "Farmer",
  student: "Student",
  entrepreneur: "Entrepreneur / Small Business",
  self_employed: "Self-employed",
  salaried: "Salaried",
  street_vendor: "Street vendor",
  artisan: "Artisan",
  casual_labour: "Casual labour",
  unemployed: "Unemployed",
  homemaker: "Homemaker",
  senior_citizen: "Senior citizen",
};

const INCOME_LABELS = {
  under_1l: "Under ₹1 lakh / year",
  "1l_to_2_5l": "₹1L – ₹2.5L / year",
  "2_5l_to_5l": "₹2.5L – ₹5L / year",
  "5l_to_8l": "₹5L – ₹8L / year",
  above_8l: "Above ₹8 lakh / year",
};

export class SaathiApp {
  static data = null;
  static profile = {};
  static lastScreening = null;
  static shortlist = [];

  static page = {
    async init() {
      SaathiApp.data = await loadSchemesData();
      SaathiApp.populateSelects();
      SaathiApp.lastScreening = screenAllSchemes(SaathiApp.data.schemes, SaathiApp.profile);
      SaathiApp.render();
      SaathiApp.bindEvents();
    },

    getState() {
      const schemes = SaathiApp.data?.schemes || [];
      const partnerAnchor =
        typeof document !== "undefined" ? document.getElementById("paperwork-desk-link") : null;
      return {
        ok: true,
        today: new Date().toISOString().slice(0, 10),
        disclaimer:
          SaathiApp.data?.disclaimer || "Information only. Confirm on the official site before applying.",
        scheme_count: schemes.length,
        scheme_ids: schemes.map((s) => s.id),
        profile: { ...SaathiApp.profile },
        shortlist: [...SaathiApp.shortlist],
        last_screening_counts: SaathiApp.lastScreening?.counts || {
          eligible: 0,
          maybe: 0,
          not_eligible: 0,
        },
        paperwork_desk_url: partnerAnchor?.href || "https://scheme-saathi-desk.scheme-saathi.workers.dev/",
      };
    },

    setProfile(input) {
      const check = validateProfile(input);
      if (!check.ok) {
        return check;
      }
      SaathiApp.profile = { ...SaathiApp.profile, ...check.profile };
      if (SaathiApp.data) {
        SaathiApp.lastScreening = screenAllSchemes(SaathiApp.data.schemes, SaathiApp.profile);
      }
      SaathiApp.syncProfileForm();
      SaathiApp.render();
      return {
        ok: true,
        profile: { ...SaathiApp.profile },
        counts: SaathiApp.lastScreening?.counts || null,
      };
    },

    async screenSchemes(optionalProfile = null) {
      if (!SaathiApp.data) SaathiApp.data = await loadSchemesData();
      let targetProfile = SaathiApp.profile;
      if (optionalProfile && typeof optionalProfile === "object" && Object.keys(optionalProfile).length > 0) {
        const check = validateProfile(optionalProfile);
        if (!check.ok) return check;
        targetProfile = { ...SaathiApp.profile, ...check.profile };
      }
      const screening = screenAllSchemes(SaathiApp.data.schemes, targetProfile);
      return {
        ok: true,
        disclaimer: SaathiApp.data.disclaimer,
        ...screening,
      };
    },

    async getScheme(schemeId) {
      if (!SaathiApp.data) SaathiApp.data = await loadSchemesData();
      const key = String(schemeId || "").trim().toLowerCase();
      const match = SaathiApp.data.schemes.find(
        (s) => s.id.toLowerCase() === key || s.name.toLowerCase() === key
      );
      if (!match) {
        return {
          ok: false,
          reason: `Unknown scheme "${schemeId}". Available IDs: ${SaathiApp.data.schemes.map((s) => s.id).join(", ")}.`,
        };
      }
      return {
        ok: true,
        disclaimer: SaathiApp.data.disclaimer,
        ...match,
      };
    },

    shortlistScheme(schemeId) {
      const schemes = SaathiApp.data?.schemes || [];
      const key = String(schemeId || "").trim().toLowerCase();
      const match = schemes.find((s) => s.id.toLowerCase() === key);
      if (!match) {
        return { ok: false, reason: `Unknown scheme_id "${schemeId}".` };
      }
      if (!SaathiApp.shortlist.includes(match.id)) {
        SaathiApp.shortlist.push(match.id);
      }
      SaathiApp.render();
      return { ok: true, shortlist: [...SaathiApp.shortlist] };
    },

    unshortlistScheme(schemeId) {
      const key = String(schemeId || "").trim().toLowerCase();
      SaathiApp.shortlist = SaathiApp.shortlist.filter((id) => id.toLowerCase() !== key);
      SaathiApp.render();
      return { ok: true, shortlist: [...SaathiApp.shortlist] };
    },

    exportChecklist(notes = "") {
      const schemes = SaathiApp.data?.schemes || [];
      const text = buildLocalChecklist(schemes, SaathiApp.shortlist, notes);
      if (typeof document !== "undefined") {
        const preview = document.getElementById("checklist-preview");
        if (preview) preview.textContent = text;
      }
      return { ok: true, checklist: text, shortlist_count: SaathiApp.shortlist.length };
    },
  };

  static populateSelects() {
    if (typeof document === "undefined") return;
    const occEl = document.getElementById("profile-occupation");
    if (occEl && occEl.options.length <= 1) {
      for (const val of ALLOWED_OCCUPATIONS) {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = OCCUPATION_LABELS[val] || val;
        occEl.appendChild(opt);
      }
    }
    const incEl = document.getElementById("profile-income");
    if (incEl && incEl.options.length <= 1) {
      for (const val of ALLOWED_INCOME_BANDS) {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = INCOME_LABELS[val] || val;
        incEl.appendChild(opt);
      }
    }
    const catEl = document.getElementById("profile-category");
    if (catEl && catEl.options.length <= 1) {
      for (const val of ALLOWED_CATEGORIES) {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = val.toUpperCase();
        catEl.appendChild(opt);
      }
    }
    const genEl = document.getElementById("profile-gender");
    if (genEl && genEl.options.length <= 1) {
      for (const val of ALLOWED_GENDERS) {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = val.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
        genEl.appendChild(opt);
      }
    }
  }

  static syncProfileForm() {
    if (typeof document === "undefined") return;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val !== undefined && val !== null ? String(val) : "";
    };
    setVal("profile-age", SaathiApp.profile.age);
    setVal("profile-state", SaathiApp.profile.state);
    setVal("profile-occupation", SaathiApp.profile.occupation);
    setVal("profile-income", SaathiApp.profile.income_band);
    setVal("profile-category", SaathiApp.profile.category);
    setVal("profile-gender", SaathiApp.profile.gender);
  }

  static render() {
    if (typeof document === "undefined" || !SaathiApp.lastScreening) return;
    const summaryEl = document.getElementById("results-summary");
    const gridEl = document.getElementById("results-grid");
    const shortlistCountEl = document.getElementById("shortlist-count");
    const { counts, results } = SaathiApp.lastScreening;

    if (summaryEl) {
      summaryEl.textContent = `${counts.eligible} eligible · ${counts.maybe} maybe / needs check · ${counts.not_eligible} not eligible`;
    }
    if (shortlistCountEl) {
      shortlistCountEl.textContent = String(SaathiApp.shortlist.length);
    }
    if (!gridEl) return;

    gridEl.replaceChildren();
    for (const r of results) {
      const card = document.createElement("article");
      card.className = `scheme-card status-${r.status}`;

      const top = document.createElement("div");
      top.className = "scheme-card-top";
      const title = document.createElement("h3");
      title.textContent = r.name;
      const chip = document.createElement("span");
      chip.className = `chip chip-${r.status}`;
      chip.textContent =
        r.status === "eligible"
          ? "Eligible"
          : r.status === "maybe"
          ? "Maybe"
          : "Not eligible";
      top.append(title, chip);

      const min = document.createElement("p");
      min.className = "meta-line";
      min.textContent = `${r.ministry} · Verified ${r.last_verified}`;

      const benefit = document.createElement("p");
      benefit.textContent = r.benefit_summary;

      const rule = document.createElement("p");
      rule.className = "rule-line";
      const ruleStrong = document.createElement("strong");
      ruleStrong.textContent = "Rule: ";
      rule.append(ruleStrong, document.createTextNode(r.deciding_rule));

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const isSaved = SaathiApp.shortlist.includes(r.id);
      const slBtn = document.createElement("button");
      slBtn.type = "button";
      slBtn.className = isSaved ? "btn btn-secondary" : "btn";
      slBtn.textContent = isSaved ? "Shortlisted ✓" : "Shortlist";
      slBtn.addEventListener("click", () => {
        if (isSaved) SaathiApp.page.unshortlistScheme(r.id);
        else SaathiApp.page.shortlistScheme(r.id);
      });

      const docsBtn = document.createElement("button");
      docsBtn.type = "button";
      docsBtn.className = "btn btn-outline";
      docsBtn.textContent = "Ask docs in chat";
      docsBtn.addEventListener("click", () => {
        const promptText = `What documents do I need for ${r.short_name}?`;
        const chatInput = document.querySelector("#agent-app textarea, [data-agent-check='input']");
        if (chatInput) {
          chatInput.value = promptText;
          chatInput.dispatchEvent(new Event("input", { bubbles: true }));
          chatInput.focus();
        }
        document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth" });
      });

      const src = document.createElement("a");
      if (isAllowedOfficialUrl(r.source_url)) {
        src.href = r.source_url;
        src.target = "_blank";
        src.rel = "noopener noreferrer";
        src.className = "source-link";
        src.textContent = "Official source ↗";
      } else {
        src.className = "source-link muted";
        src.textContent = "Official source unavailable";
      }

      actions.append(slBtn, docsBtn, src);
      card.append(top, min, benefit, rule, actions);
      gridEl.appendChild(card);
    }

    const preview = document.getElementById("checklist-preview");
    if (preview && SaathiApp.shortlist.length > 0) {
      const notes = document.getElementById("checklist-notes")?.value || "";
      preview.textContent = buildLocalChecklist(SaathiApp.data.schemes, SaathiApp.shortlist, notes);
    }
  }

  static bindEvents() {
    if (typeof document === "undefined") return;
    const form = document.getElementById("profile-form");
    const errEl = document.getElementById("profile-error");

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = {
          age: document.getElementById("profile-age")?.value,
          state: document.getElementById("profile-state")?.value,
          occupation: document.getElementById("profile-occupation")?.value,
          income_band: document.getElementById("profile-income")?.value,
          category: document.getElementById("profile-category")?.value,
          gender: document.getElementById("profile-gender")?.value,
        };
        const res = SaathiApp.page.setProfile(input);
        if (!res.ok) {
          if (errEl) {
            errEl.textContent = res.reason;
            errEl.hidden = false;
          }
          return;
        }
        if (errEl) {
          errEl.textContent = "";
          errEl.hidden = true;
        }
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    const clearBtn = document.getElementById("profile-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        SaathiApp.profile = {};
        SaathiApp.syncProfileForm();
        if (SaathiApp.data) {
          SaathiApp.lastScreening = screenAllSchemes(SaathiApp.data.schemes, SaathiApp.profile);
        }
        if (errEl) {
          errEl.textContent = "";
          errEl.hidden = true;
        }
        SaathiApp.render();
      });
    }

    const exportBtn = document.getElementById("export-checklist-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const notes = document.getElementById("checklist-notes")?.value || "";
        const res = SaathiApp.page.exportChecklist(notes);
        const blob = new Blob([res.checklist], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "scheme-saathi-checklist.txt";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }

    for (const btn of document.querySelectorAll(".sample-lang-btn")) {
      btn.addEventListener("click", () => {
        const query = btn.getAttribute("data-query") || "";
        const chatInput = document.querySelector("#agent-app textarea, [data-agent-check='input']");
        if (chatInput) {
          chatInput.value = query;
          chatInput.dispatchEvent(new Event("input", { bubbles: true }));
          chatInput.focus();
        }
        document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    SaathiApp.page.init().catch((err) => {
      console.error("Failed to initialize Scheme Saathi:", err);
      const summaryEl = document.getElementById("results-summary");
      if (summaryEl) {
        summaryEl.textContent = "Could not load schemes dataset. Please refresh the page.";
      }
    });
  });
}
