export type TrialItem = { id: string; name: string; image: string; stock: number };

/** Browser-only practice pick weighted by real remaining stock; never reserves anything. */
export function pickTrialItem<T extends TrialItem>(items: T[], rand: () => number = Math.random): T | null {
  const pool = items.filter((i) => i.stock > 0);
  const total = pool.reduce((s, i) => s + i.stock, 0);
  if (!total) return null;
  let r = rand() * total;
  for (const item of pool) { r -= item.stock; if (r < 0) return item; }
  return pool[pool.length - 1] ?? null;
}
