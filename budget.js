// budget.js - Budget check feature (code-based implementation)
// Layers: 1) validation  2) core logic  3) user-facing output

const CATEGORIES = ["Food", "Transport", "Study", "Other"];
const MAX_AMOUNT = 1000000;
const MAX_NOTE = 50;
const WARN_THRESHOLD = 0.8;

// ---- 1) Input validation ----
function validateInput(input) {
  const errors = [];
  const raw = input.amount;
  const amount = typeof raw === "string" ? raw.trim() : raw;
  const amountNum = amount === "" || amount === null || amount === undefined ? NaN : Number(amount);

  if (!Number.isFinite(amountNum)) errors.push("Amount must be a number.");
  else if (amountNum <= 0) errors.push("Amount must be greater than 0.");
  else if (amountNum > MAX_AMOUNT) errors.push("Amount must not exceed " + MAX_AMOUNT + ".");

  if (!CATEGORIES.includes(input.category)) errors.push("Category must be one of: " + CATEGORIES.join(", ") + ".");

  const limitRaw = typeof input.limit === "string" ? input.limit.trim() : input.limit;
  const limitNum = limitRaw === "" || limitRaw === null || limitRaw === undefined ? NaN : Number(limitRaw);
  if (!Number.isFinite(limitNum) || limitNum <= 0) errors.push("Limit must be a number greater than 0.");

  const note = input.note === undefined || input.note === null ? "" : String(input.note);
  if (note.length > MAX_NOTE) errors.push("Note must be at most " + MAX_NOTE + " characters.");

  return { valid: errors.length === 0, errors, amount: amountNum, limit: limitNum, note };
}

// ---- 2) Core logic (pure: does not mutate the given state) ----
function getStatus(percent) {
  if (percent > 100) return "OVER_BUDGET";
  if (percent >= WARN_THRESHOLD * 100) return "WARNING";
  return "OK";
}

function addExpense(state, input) {
  const v = validateInput(input);
  if (!v.valid) return { ok: false, errors: v.errors, state };
  const prev = state[input.category] || 0;
  const total = Math.round((prev + v.amount) * 100) / 100;
  const percent = Math.round((total / v.limit) * 1000) / 10;
  const status = getStatus(percent);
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
