// JSON ledger → CSV (one row per value). Shared by sync and check so the CSV can't drift.
export const COLUMNS = ["id", "group", "label", "value", "number", "unit", "from", "to", "status", "basis", "url", "checked", "note", "cite"];
const cell = (v) => {
  const s = v === undefined || v === null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const toCsv = (ledger) =>
  [COLUMNS.join(","), ...ledger.values.map((v) => COLUMNS.map((c) => cell(v[c])).join(","))].join("\n") + "\n";
