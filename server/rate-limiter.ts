export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimiterOptions {
  maxRequests: number;
  windowMs: number;
  maxTrackedKeys?: number;
}

/**
 * Sliding-window in-memory rate limiter for contact endpoints.
 * Keeps memory bounded by pruning expired windows and capping tracked keys.
 */
export class SlidingWindowRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly maxTrackedKeys: number;
  private readonly store = new Map<string, number[]>();

  constructor(options: RateLimiterOptions) {
    this.maxRequests = options.maxRequests;
    this.windowMs = options.windowMs;
    this.maxTrackedKeys = options.maxTrackedKeys ?? 5000;
  }

  check(key: string, now = Date.now()): RateLimitResult {
    const normalizedKey = key.trim() || "unknown";
    const cutoff = now - this.windowMs;
    const existing = this.store.get(normalizedKey) ?? [];
    const recent = existing.filter((timestamp) => timestamp > cutoff);

    if (recent.length >= this.maxRequests) {
      const oldestInWindow = recent[0] ?? now;
      const retryAfterMs = Math.max(1000, oldestInWindow + this.windowMs - now);
      this.store.set(normalizedKey, recent);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    recent.push(now);
    this.store.set(normalizedKey, recent);
    this.pruneIfNeeded(cutoff);

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - recent.length),
      retryAfterSeconds: 0,
    };
  }

  reset(): void {
    this.store.clear();
  }

  private pruneIfNeeded(cutoff: number): void {
    if (this.store.size <= this.maxTrackedKeys) return;
    for (const [entryKey, timestamps] of this.store.entries()) {
      const active = timestamps.filter((t) => t > cutoff);
      if (active.length === 0) {
        this.store.delete(entryKey);
      } else {
        this.store.set(entryKey, active);
      }
    }
  }
}
