type Entry = { submissions: number; expires: number };

export function createRateLimit({ max, windowMs, capacity }: {
  max: number;
  windowMs: number;
  capacity: number;
}) {
  const entries = new Map<string, Entry>();

  return function retryAfter(key: string, now = performance.now()): number {
    // Fixed windows put the earliest expiry first. Each expired entry is removed once.
    for (const [visitor, entry] of entries) {
      if (entry.expires > now) break;
      entries.delete(visitor);
    }

    const current = entries.get(key);
    if (!current) {
      if (entries.size >= capacity) {
        const earliest = entries.values().next().value as Entry;
        return Math.max(1, Math.ceil((earliest.expires - now) / 1000));
      }
      entries.set(key, { submissions: 1, expires: now + windowMs });
      return 0;
    }

    if (current.submissions >= max) return Math.max(1, Math.ceil((current.expires - now) / 1000));
    current.submissions += 1;
    return 0;
  };
}
