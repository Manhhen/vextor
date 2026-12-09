import { createHash, createHmac, timingSafeEqual } from "node:crypto";

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_BUCKETS = new Map<string, RateBucket>();

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

export function constantTimeEqual(a: string, b: string): boolean {
  const hashA = sha256(a);
  const hashB = sha256(b);
  return timingSafeEqual(hashA, hashB);
}

export function signDashboardToken(secret: string): string {
  const payload = "vextor_admin_v1";
  const sig = createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyDashboardToken(token: string | undefined, secret: string): boolean {
  if (!token) return false;
  const expected = signDashboardToken(secret);
  return constantTimeEqual(token, expected);
}

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  return "local";
}

export function checkRateLimit(
  bucketKey: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (RATE_BUCKETS.size > 2000) {
    for (const [k, v] of RATE_BUCKETS.entries()) {
      if (v.resetAt <= now) RATE_BUCKETS.delete(k);
    }
  }

  const existing = RATE_BUCKETS.get(bucketKey);
  if (!existing || existing.resetAt <= now) {
    RATE_BUCKETS.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
