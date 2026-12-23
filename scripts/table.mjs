// Writes the value table into README.md between the TABLE markers, so the README can't show stale values.
// Usage: node scripts/table.mjs [--check]
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname;
const ledger = JSON.parse(readFileSync(root + "data/kr-values.json", "utf8"));
const STATUS = { "in-force": "시행 중", enacted: "확정", announced: "발표만" };
const esc = (s) => String(s).replace(/\|/g, "\\|");
const rows = ledger.values.map((v) => `| \`${v.id}\` | ${esc(v.label)} | ${esc(v.value)} | ${v.from}${v.to ? `~${v.to}` : "~"} | ${STATUS[v.status]} | [${esc(v.basis)}](${v.url}) |`);
const table = [`기준일 ${ledger.asOf} · ${ledger.values.length}줄`, "", "| id | 항목 | 값 | 적용 | 상태 | 근거 원문 |", "|---|---|---|---|---|---|", ...rows].join("\n");
const readme = readFileSync(root + "README.md", "utf8");
const next = readme.replace(/(<!-- TABLE:START -->)[\s\S]*?(<!-- TABLE:END -->)/, (_, a, b) => `${a}\n${table}\n${b}`);
if (process.argv.includes("--check")) {
  if (next !== readme) { console.error("README table is out of date: run node scripts/table.mjs"); process.exit(1); }
  console.log("ok: README table");
} else writeFileSync(root + "README.md", next);
