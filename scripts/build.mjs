// Writes data/world-values.json, data/world-values.csv and the README table from scripts/source.mjs.
// Usage: node scripts/build.mjs [--check]   (--check fails if any generated file is out of date)
import { readFileSync, writeFileSync } from "node:fs";
import { values, ASOF } from "./source.mjs";
import { toCsv } from "./csv.mjs";

const root = new URL("..", import.meta.url).pathname;
const REPO = "https://github.com/yuli3/world-public-values";
const fmt = (v) => `${v.number.toLocaleString("en-US")} ${v.currency}/${v.per}`;
const ledger = {
  name: "World Public Values (OIYO)",
  repository: REPO,
  asOf: ASOF,
  note: "Only values whose official page was read. status announced = only the announcement was read, not the decree or notice text.",
  license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
  values: values.map((v) => ({ ...v, value: fmt(v), cite: `${REPO}#${v.id}` })),
};
const json = JSON.stringify(ledger, null, 2) + "\n";
const csv = toCsv(ledger);
const STATUS = { "in-force": "in force", enacted: "enacted", announced: "announced" };
const esc = (s) => String(s).replace(/\|/g, "\\|");
const rows = ledger.values.map((v) => `| ${v.country} | \`${v.id}\` | ${esc(v.label)} | ${esc(v.value)} | ${v.from}${v.to ? `~${v.to}` : "~"} | ${STATUS[v.status]} | [${esc(v.basis)}](${v.url}) |`);
const table = [`As of ${ASOF} · ${ledger.values.length} values · ${new Set(ledger.values.map((v) => v.country)).size} countries/territories`, "", "| | id | item | value | applies | status | official source |", "|---|---|---|---|---|---|---|", ...rows].join("\n");
const files = { "data/world-values.json": json, "data/world-values.csv": csv };
for (const f of ["README.md", "README.ko.md"]) files[f] = readFileSync(root + f, "utf8").replace(/(<!-- TABLE:START -->)[\s\S]*?(<!-- TABLE:END -->)/, (_, a, b) => `${a}\n${table}\n${b}`);
const check = process.argv.includes("--check");
let stale = [];
for (const [f, text] of Object.entries(files)) {
  let cur = ""; try { cur = readFileSync(root + f, "utf8"); } catch {}
  if (cur !== text) check ? stale.push(f) : writeFileSync(root + f, text);
}
if (stale.length) { console.error(`out of date: ${stale.join(", ")} (run node scripts/build.mjs)`); process.exit(1); }
console.log(`${check ? "ok" : "built"}: ${ledger.values.length} values`);
