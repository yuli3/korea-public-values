// Checks data/ without dependencies: field types, unique ids, dates, https sources, CSV in step with JSON.
import { readFileSync } from "node:fs";
import { toCsv } from "./csv.mjs";

const root = new URL("..", import.meta.url).pathname;
const ledger = JSON.parse(readFileSync(root + "data/kr-values.json", "utf8"));
const csv = readFileSync(root + "data/kr-values.csv", "utf8");
const errors = [];
const date = /^\d{4}-\d{2}-\d{2}$/;
const STATUS = new Set(["in-force", "enacted", "announced"]);
const UNITS = new Set(["KRW", "KRW/hour", "KRW/day", "KRW/month", "ratio"]);
const seen = new Set();

if (!date.test(ledger.asOf)) errors.push(`asOf is not YYYY-MM-DD: ${ledger.asOf}`);
if (!Array.isArray(ledger.values) || ledger.values.length === 0) errors.push("values is empty");
for (const v of ledger.values ?? []) {
  const at = v.id ?? "(no id)";
  if (!/^[a-z0-9-]+$/.test(v.id ?? "")) errors.push(`${at}: id must be lowercase-kebab`);
  if (seen.has(v.id)) errors.push(`${at}: duplicate id`);
  seen.add(v.id);
  for (const k of ["group", "label", "value", "basis"]) if (typeof v[k] !== "string" || !v[k]) errors.push(`${at}: ${k} missing`);
  if (typeof v.number !== "number" || !Number.isFinite(v.number)) errors.push(`${at}: number must be finite`);
  if (v.unit === "ratio" && !(v.number >= 0 && v.number <= 1)) errors.push(`${at}: ratio out of 0..1`);
  if (!UNITS.has(v.unit)) errors.push(`${at}: unknown unit ${v.unit}`);
  if (!STATUS.has(v.status)) errors.push(`${at}: unknown status ${v.status}`);
  for (const k of ["from", "checked"]) if (!date.test(v[k] ?? "")) errors.push(`${at}: ${k} not YYYY-MM-DD`);
  if (v.to !== undefined && (!date.test(v.to) || v.to < v.from)) errors.push(`${at}: bad to`);
  if (!/^https:\/\//.test(v.url ?? "")) errors.push(`${at}: url must be https (official source)`);
  if (v.checked > ledger.asOf) errors.push(`${at}: checked after asOf`);
}
if (csv !== toCsv(ledger)) errors.push("data/kr-values.csv is out of date: run the sync script");

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`ok: ${ledger.values.length} values, asOf ${ledger.asOf}`);
