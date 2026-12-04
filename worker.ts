// OpenNext only emits fetch. This wrapper adds a daily reminder cron.
// `.open-next/worker.js` is created at build time.
// @ts-expect-error generated worker
import { default as handler } from "./.open-next/worker.js";

export default {
  fetch: handler.fetch,

  async scheduled(_event: ScheduledEvent, env: CloudflareEnv, ctx: ExecutionContext) {
    const secret = env.CRON_SECRET || env.ADMIN_SECRET;
    const origin = (env.NEXT_PUBLIC_SITE_URL || "https://pau-nafeesahbr.com").replace(/\/$/, "");
    if (!secret) return;

    ctx.waitUntil(
      handler.fetch(
        new Request(`${origin}/api/cron/appointment-reminders`, {
          method: "POST",
          headers: { Authorization: `Bearer ${secret}` },
        }),
        env,
        ctx,
      ),
    );
  },
} satisfies ExportedHandler<CloudflareEnv>;
