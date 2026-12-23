import assert from "node:assert/strict";
import { get, on, cite, values } from "./index.mjs";

assert.equal(get("de-min-wage-2027").number, 14.6);
const deJan27 = on("2027-01-15", { country: "de", group: "min-wage" });
assert.deepEqual(deJan27.map((v) => v.id), ["de-min-wage-2027"]);
assert.equal(on("2026-06-01", { country: "GB", group: "min-wage" }).length, 4);
assert.ok(on("2027-05-01", { country: "GB", status: ["in-force", "enacted"] }).every((v) => v.status !== "announced"));
assert.match(cite("fr-smic-2026-12"), /service-public\.gouv\.fr/);
assert.equal(get("nope"), undefined);
for (const v of values) assert.ok(v.url.startsWith("https://"), v.id);
console.log(`ok: ${values.length} values`);
