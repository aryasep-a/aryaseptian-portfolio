import stats from "./stats.json";

export type StatEntry = {
  value: string;
  source: string;
  synced_at: string;
  verified: boolean;
  stale?: boolean;
  note?: string;
};

const entries = stats.entries as Record<string, StatEntry>;

export function getStat(key: string): StatEntry | null {
  return entries[key] ?? null;
}

export function statValue(key: string, fallback: string): string {
  return getStat(key)?.value ?? fallback;
}

export function statMeta(key: string): StatEntry | null {
  return getStat(key);
}