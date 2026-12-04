import { NextResponse } from "next/server";
import { isCronAuthorized } from "@/lib/cron-auth";
import { sendDueAppointmentReminders } from "@/lib/reminders";

export async function POST(request: Request) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const summary = await sendDueAppointmentReminders();
  return NextResponse.json({ ok: true, ...summary });
}
