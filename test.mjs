import assert from "node:assert/strict";
import { get, on, cite, values } from "./index.mjs";

assert.equal(get("min-wage-2026").number, 10320);
assert.ok(on("2027-03-01").some((v) => v.id === "min-wage-2027"));
assert.ok(!on("2027-03-01").some((v) => v.id === "min-wage-2026"));
assert.ok(on("2027-03-01", { status: ["in-force"] }).every((v) => v.status === "in-force"));
assert.match(cite("min-wage-2026"), /고용노동부고시/);
assert.equal(get("nope"), undefined);
console.log(`ok: ${values.length} values`);
