import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { env } from "@/lib/env";

const enabled = Boolean(env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN);

const ratelimit = enabled
  ? new Ratelimit({
      redis: new Redis({
        url: env.UPSTASH_REDIS_REST_URL!,
        token: env.UPSTASH_REDIS_REST_TOKEN!,
      }),
      limiter: Ratelimit.slidingWindow(10, "1 m"),
      analytics: true,
      prefix: "launchforge",
    })
  : null;

export async function rateLimit(identifier: string) {
  if (!ratelimit) return { success: true, limit: 10, remaining: 10, reset: 0 };
  return ratelimit.limit(identifier);
}
