// world-public-values: official minimum wages and other public reference values for 11 countries and territories,
// each with its official source link and check date. No dependencies; Node ≥18, Deno, Bun and browsers.
import ledger from "./data/world-values.json" with { type: "json" };

export { ledger };
export const values = ledger.values;

/** One value by id, e.g. get("de-min-wage-2027"). */
export const get = (id) => values.find((v) => v.id === id);

/**
 * Values that apply on a date (YYYY-MM-DD): from ≤ date and (no `to` or date ≤ to).
 * Options: { country: "DE", group: "min-wage", status: ["in-force", "enacted"] }.
 */
export const on = (date, { country, group, status } = {}) =>
  values.filter((v) =>
    v.from <= date && (!v.to || date <= v.to) &&
    (!country || v.country === country.toUpperCase()) && (!group || v.group === group) && (!status || status.includes(v.status)));

/** Citation line for answers that must show where a number comes from. */
export const cite = (id) => {
  const v = get(id);
  return v && `${v.label} (${v.country}${v.scope && v.scope !== "national" ? `, ${v.scope}` : ""}): ${v.value} from ${v.from} — ${v.basis}, ${v.url} (checked ${v.checked}, ${v.status})`;
};
