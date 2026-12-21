// Fixed-window rate limiter kept in server memory.
// Good enough for the assignment; on Vercel each instance has its own counter.
const hits = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit = 10, windowMs = 60_000) {
  const now = Date.now();

  // remove expired entries so the map does not grow forever
  if (hits.size > 1000) {
    for (const [k, v] of hits) if (now > v.reset) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry || now > entry.reset) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }

  entry.count += 1;
  if (entry.count > limit) {
    return { ok: false, retryAfter: Math.ceil((entry.reset - now) / 1000) };
  }
  return { ok: true, retryAfter: 0 };
}