// Copy the ledger from a tools-oiyo checkout into data/ and regenerate the CSV.
// Usage: node --experimental-strip-types scripts/sync-from-tools.mjs <path-to-tools-oiyo>
// WHY: tools-oiyo's src/data/kr-value-ledger.ts reads the same constants the calculators use,
// so this repository never holds a value the calculators disagree with.
import { writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

const tools = process.argv[2];
if (!tools) { console.error("usage: sync-from-tools.mjs <path-to-tools-oiyo>"); process.exit(2); }
const mod = await import(pathToFileURL(resolve(tools, "src/data/kr-value-ledger.ts")).href);
const root = new URL("..", import.meta.url).pathname;
const ledger = mod.ledgerJson();
writeFileSync(join(root, "data/kr-values.json"), JSON.stringify(ledger, null, 2) + "\n");
const { toCsv } = await import("./csv.mjs");
writeFileSync(join(root, "data/kr-values.csv"), toCsv(ledger));
console.log(`synced ${ledger.values.length} values (asOf ${ledger.asOf})`);
