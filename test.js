// test.js - common test suite (run: node test.js)
const { addExpense, formatResult } = require("./budget.js");

const cases = [
  { id: "T1", name: "Normal: 500 of 1000 -> OK", run: () => addExpense({}, { amount: "500", category: "Food", limit: "1000" }), expect: r => r.ok && r.percent === 50 && r.status === "OK" },
  { id: "T2", name: "Boundary: exactly 80% -> WARNING", run: () => addExpense({}, { amount: "800", category: "Food", limit: "1000" }), expect: r => r.ok && r.percent === 80 && r.status === "WARNING" },
  { id: "T3", name: "Boundary: just under 80% (799) -> OK", run: () => addExpense({}, { amount: "799", category: "Food", limit: "1000" }), expect: r => r.ok && r.status === "OK" },
  { id: "T4", name: "Boundary: exactly 100% -> WARNING", run: () => addExpense({}, { amount: "1000", category: "Food", limit: "1000" }), expect: r => r.ok && r.percent === 100 && r.status === "WARNING" },
  { id: "T5", name: "Over: 1001 of 1000 -> OVER_BUDGET", run: () => addExpense({}, { amount: "1001", category: "Food", limit: "1000" }), expect: r => r.ok && r.status === "OVER_BUDGET" },
  { id: "T6", name: "Invalid amount: 0 / negative / text / empty -> error, state unchanged", run: () => ["0", "-5", "abc", ""].map(a => addExpense({ Food: 100 }, { amount: a, category: "Food", limit: "1000" })), expect: rs => rs.every(r => !r.ok && r.state.Food === 100) },
  { id: "T7", name: "Invalid category -> error", run: () => addExpense({}, { amount: "10", category: "Games", limit: "1000" }), expect: r => !r.ok },
  { id: "T8", name: "Repeated operations accumulate: 500 + 300 -> 80% WARNING", run: () => { const a = addExpense({}, { amount: "500", category: "Food", limit: "1000" }); return addExpense(a.state, { amount: "300", category: "Food", limit: "1000" }); }, expect: r => r.ok && r.total === 800 && r.status === "WARNING" },
  { id: "T9", name: "Note longer than 50 chars -> error", run: () => addExpense({}, { amount: "10", category: "Food", limit: "1000", note: "x".repeat(51) }), expect: r => !r.ok },
  { id: "T10", name: "Different categories are independent", run: () => { const a = addExpense({}, { amount: "900", category: "Food", limit: "1000" }); return addExpense(a.state, { amount: "100", category: "Study", limit: "1000" }); }, expect: r => r.ok && r.total === 100 && r.status === "OK" },
];

let pass = 0;
for (const c of cases) {
  let ok = false, out = "";
  try { const r = c.run(); ok = c.expect(r); out = Array.isArray(r) ? r.map(formatResult).join(" | ") : formatResult(r); } catch (e) { out = "EXCEPTION " + e.message; }
  if (ok) pass++;
  console.log((ok ? "PASS " : "FAIL ") + c.id + " " + c.name + "\n     -> " + out);
}
console.log("\n" + pass + "/" + cases.length + " passed");
process.exit(pass === cases.length ? 0 : 1);
