export type Status = "in-force" | "enacted" | "announced";
export type Unit = "KRW" | "KRW/hour" | "KRW/day" | "KRW/month" | "ratio";
export interface Value {
  id: string; group: string; label: string; value: string; number: number; unit: Unit;
  from: string; to?: string; note?: string; status: Status; basis: string; url: string;
  checked: string; cite: string; tools: string[];
}
export interface Ledger { name: string; url: string; asOf: string; note: string; values: Value[] }
export const ledger: Ledger;
export const values: Value[];
export function get(id: string): Value | undefined;
export function on(date: string, opts?: { status?: Status[] }): Value[];
export function cite(id: string): string | undefined;
