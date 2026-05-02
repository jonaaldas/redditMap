// In-memory counter store keyed by postId.
// Swap for Redis/DB when you outgrow a single process.
const counts = new Map<string, number>();

export const counterStore = {
  get(postId: string): number {
    return counts.get(postId) ?? 0;
  },
  incr(postId: string, by: number): number {
    const next = (counts.get(postId) ?? 0) + by;
    counts.set(postId, next);
    return next;
  },
};
