// Checks data/ without dependencies: field types, unique ids, ISO dates, https official sources, no overlapping periods.
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname;
const ledger = JSON.parse(readFileSync(root + "data/world-values.json", "utf8"));
const errors = [];
const date = /^\d{4}-\d{2}-\d{2}$/;
const STATUS = new Set(["in-force", "enacted", "announced"]);
const PER = new Set(["hour", "day", "week", "month", "year"]);
const seen = new Set();
for (const v of ledger.values) {
  const at = v.id ?? "(no id)";
  if (!/^[a-z]{2}-[a-z0-9-]+$/.test(v.id ?? "")) errors.push(`${at}: id must be <country>-lowercase-kebab`);
  if (seen.has(v.id)) errors.push(`${at}: duplicate id`);
  seen.add(v.id);
  if (!/^[A-Z]{2}$/.test(v.country) || !v.id.startsWith(v.country.toLowerCase() + "-")) errors.push(`${at}: country must be ISO 3166-1 alpha-2 and match the id`);
  for (const k of ["group", "scope", "label", "basis", "value"]) if (typeof v[k] !== "string" || !v[k]) errors.push(`${at}: ${k} missing`);
  if (!(typeof v.number === "number" && Number.isFinite(v.number) && v.number > 0)) errors.push(`${at}: number must be > 0`);
  if (!/^[A-Z]{3}$/.test(v.currency)) errors.push(`${at}: currency must be ISO 4217`);
  if (!PER.has(v.per)) errors.push(`${at}: unknown per ${v.per}`);
  if (!STATUS.has(v.status)) errors.push(`${at}: unknown status ${v.status}`);
  for (const k of ["from", "checked"]) if (!date.test(v[k] ?? "")) errors.push(`${at}: ${k} not YYYY-MM-DD`);
  if (v.to !== undefined && (!date.test(v.to) || v.to < v.from)) errors.push(`${at}: bad to`);
  if (!/^https:\/\//.test(v.url ?? "")) errors.push(`${at}: url must be https (official source)`);
  if (v.checked > ledger.asOf) errors.push(`${at}: checked after asOf`);
}
// Two values for the same country, group and scope must not apply on the same day.
const key = (v) => `${v.country}|${v.group}|${v.scope}`;
const groups = Object.groupBy(ledger.values, key);
for (const [k, list] of Object.entries(groups)) {
  const s = [...list].sort((a, b) => a.from.localeCompare(b.from));
  for (let i = 1; i < s.length; i++) if (!s[i - 1].to || s[i - 1].to >= s[i].from) errors.push(`${k}: ${s[i - 1].id} overlaps ${s[i].id} (set "to" on the older one)`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`ok: ${ledger.values.length} values, asOf ${ledger.asOf}`);
