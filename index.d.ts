export type Status = "in-force" | "enacted" | "announced";
export type Per = "hour" | "day" | "week" | "month" | "year";
export interface Value {
  id: string; country: string; group: string; scope: string; label: string; labelLocal?: string;
  value: string; number: number; currency: string; per: Per;
  from: string; to?: string; note?: string; status: Status; basis: string; url: string; checked: string; cite: string;
}
export interface Ledger { name: string; repository: string; asOf: string; note: string; license: string; values: Value[] }
export const ledger: Ledger;
export const values: Value[];
export function get(id: string): Value | undefined;
export function on(date: string, opts?: { country?: string; group?: string; status?: Status[] }): Value[];
export function cite(id: string): string | undefined;
