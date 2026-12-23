// korea-public-values: read Korea's official reference values (minimum wage, social insurance rates,
// tax brackets…) with their legal basis and source link. No dependencies, works in Node ≥18, Deno, Bun and browsers.
import ledger from "./data/kr-values.json" with { type: "json" };

export { ledger };
export const values = ledger.values;

/** One value by id, e.g. get("min-wage-2027"). */
export const get = (id) => values.find((v) => v.id === id);

/**
 * Values in effect on a date (YYYY-MM-DD). A value counts when from ≤ date and (no `to` or date ≤ to).
 * Pass { status: ["in-force", "enacted"] } to leave out values that were only announced.
 */
export const on = (date, { status } = {}) =>
  values.filter((v) => v.from <= date && (!v.to || date <= v.to) && (!status || status.includes(v.status)));

/** Citation line for a value: label, value, basis and source, for answers that must show where a number comes from. */
export const cite = (id) => {
  const v = get(id);
  return v && `${v.label}: ${v.value} (${v.basis}, ${v.url}; checked ${v.checked})`;
};
