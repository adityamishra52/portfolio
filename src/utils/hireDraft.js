import { budgets, emptyAnswers } from "../data/hireFlow";

// Keeps unfinished answers in this browser, so a refresh does not lose them.
// Contact details are left out on purpose: the browser may be shared.
const DRAFT_KEY = "aditaya_portfolio_hire_draft";

const defaultCurrency = () => {
  try {
    return /Asia\/(Kolkata|Calcutta)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "INR" : "USD";
  } catch {
    return "INR";
  }
};

export const newAnswers = () => ({ ...emptyAnswers, currency: defaultCurrency() });

export const loadDraft = () => {
  const fresh = newAnswers();
  try {
    const saved = JSON.parse(window.localStorage.getItem(DRAFT_KEY));
    if (!saved || typeof saved !== "object") return fresh;
    // Keep only values of the expected kind, so an outdated draft cannot break the page.
    const draft = { ...fresh };
    Object.keys(fresh).forEach((key) => {
      const sameKind = typeof saved[key] === typeof fresh[key] && Array.isArray(saved[key]) === Array.isArray(fresh[key]);
      if (sameKind && saved[key] !== null) draft[key] = saved[key];
    });
    draft.role = { ...fresh.role, ...draft.role };
    if (!budgets[draft.currency]) draft.currency = fresh.currency;
    return draft;
  } catch {
    return fresh;
  }
};

export const saveDraft = (answers) => {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
  } catch {
    // Private mode or full storage: the form still works, it just will not survive a refresh.
  }
};

export const clearDraft = () => {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing to clear.
  }
};
