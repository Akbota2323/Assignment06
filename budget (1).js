// budget.js - Budget check feature (code-based implementation) - v2 (after review fixes)
// Layers: 1) validation  2) core logic  3) user-facing output

const CATEGORIES = ["Food", "Transport", "Study", "Other"];
const MAX_AMOUNT = 1000000;
const MAX_LIMIT = 10000000;
const MAX_NOTE = 50;

// ---- 1) Input validation ----
// FIX F3/F4/F5/F10: accept only plain decimals with up to 2 digits (no 1e3, 0x10, true, 1e-7).
function parseMoney(value) {
  if (typeof value !== "string" && typeof value !== "number") return NaN;
  const s = String(value).trim();
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return NaN;
  return Number(s);
}

function validateInput(input) {
  const errors = [];

  const amount = parseMoney(input.amount);
  if (Number.isNaN(amount)) errors.push("Amount must be a number (digits, up to 2 decimals).");
  else if (amount <= 0) errors.push("Amount must be greater than 0.");
  else if (amount > MAX_AMOUNT) errors.push("Amount must not exceed " + MAX_AMOUNT + ".");

  if (!CATEGORIES.includes(input.category)) errors.push("Category must be one of: " + CATEGORIES.join(", ") + ".");

  const limit = parseMoney(input.limit);
  if (Number.isNaN(limit) || limit <= 0) errors.push("Limit must be a number greater than 0.");
  else if (limit > MAX_LIMIT) errors.push("Limit must not exceed " + MAX_LIMIT + ".");

  const note = input.note === undefined || input.note === null ? "" : String(input.note);
  if (note.length > MAX_NOTE) errors.push("Note must be at most " + MAX_NOTE + " characters.");

  return { valid: errors.length === 0, errors, amount, limit, note };
}

// ---- 2) Core logic (pure: does not mutate the given state) ----
// FIX F1/F2: status is decided on exact integer cents, not on the rounded display percent.
const toCents = x => Math.round(x * 100);

function getStatus(totalCents, limitCents) {
  if (totalCents > limitCents) return "OVER_BUDGET";
  if (totalCents * 10 >= limitCents * 8) return "WARNING"; // >= 80%
  return "OK";
}

function addExpense(state, input) {
  const v = validateInput(input);
  if (!v.valid) return { ok: false, errors: v.errors, state };
  const prev = state[input.category] || 0;
  const totalCents = toCents(prev) + toCents(v.amount);
  const total = totalCents / 100;
  const percent = Math.round((totalCents / toCents(v.limit)) * 1000) / 10; // display only
  const status = getStatus(totalCents, toCents(v.limit));
  const newState = Object.assign({}, state, { [input.category]: total });
  return { ok: true, category: input.category, total, percent, status, note: v.note, state: newState };
}

// ---- 3) User-facing output (plain text; the UI must insert it with textContent) ----
function formatResult(r) {
  if (!r.ok) return "ERROR: " + r.errors.join(" ");
  const label = { OK: "OK", WARNING: "WARNING - close to limit", OVER_BUDGET: "OVER BUDGET" }[r.status];
  return r.category + ": total " + r.total + " (" + r.percent + "% of limit) -> " + label;
}

if (typeof module !== "undefined") module.exports = { validateInput, addExpense, getStatus, formatResult, CATEGORIES };
