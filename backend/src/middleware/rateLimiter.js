/**
 * Lightweight in-memory sliding-window rate limiter per client IP.
 * Avoids external Redis/database dependencies while protecting AI endpoints.
 */
export function createRateLimiter({
  windowMs = 60_000,
  maxRequests = 25,
  message = 'Too many requests. Please wait a moment before trying again.',
} = {}) {
  const hits = new Map();

  // Periodically prune expired IP buckets so memory stays bounded.
  const cleanupTimer = setInterval(() => {
    const cutoff = Date.now() - windowMs;
    for (const [key, timestamps] of hits.entries()) {
      const active = timestamps.filter((ts) => ts > cutoff);
      if (active.length === 0) {
        hits.delete(key);
      } else {
        hits.set(key, active);
      }
    }
  }, windowMs);
  cleanupTimer.unref();

  return function rateLimiter(req, res, next) {
    const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const cutoff = now - windowMs;

    const recent = (hits.get(clientIp) || []).filter((ts) => ts > cutoff);

    if (recent.length >= maxRequests) {
      const oldest = recent[0];
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((oldest + windowMs - now) / 1000)
      );
      res.setHeader('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        ok: false,
        error: {
          code: 'RATE_LIMITED',
          message,
          retryAfterSeconds,
        },
      });
    }

    recent.push(now);
    hits.set(clientIp, recent);
    return next();
  };
}
