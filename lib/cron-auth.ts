import { runtimeString } from "@/lib/cloudflare";
import { timingSafeEqual } from "crypto";

function cronSecret() {
  return runtimeString("CRON_SECRET") || runtimeString("ADMIN_SECRET") || "";
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/** Accepts `Authorization: Bearer <CRON_SECRET|ADMIN_SECRET>`. */
export function isCronAuthorized(request: Request) {
  const secret = cronSecret();
  if (!secret) return false;
  const header = request.headers.get("authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match) return false;
  return safeEqual(match[1].trim(), secret);
}
