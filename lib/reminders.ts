import { listAppointmentsForDate } from "@/lib/appointments";
import { getItem, putItem } from "@/lib/db";
import { salonTimezone } from "@/lib/site";
import { sendAppointmentReminder } from "@/lib/sms";

const REMINDER = "sms-reminder";

export function salonDateIso(at = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: salonTimezone(),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(at);
}

export function addCalendarDays(dateIso: string, days: number) {
  const [year, month, day] = dateIso.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(
    next.getUTCDate(),
  ).padStart(2, "0")}`;
}

export async function sendDueAppointmentReminders() {
  const tomorrow = addCalendarDays(salonDateIso(), 1);
  const appointments = await listAppointmentsForDate(tomorrow);
  const summary = { date: tomorrow, sent: 0, skipped: 0, failed: 0 };

  for (const appointment of appointments) {
    if (await getItem(REMINDER, appointment.id)) {
      summary.skipped += 1;
      continue;
    }

    const outcome = await sendAppointmentReminder(appointment);
    if (outcome === "sent") {
      await putItem({
        pk: REMINDER,
        sk: appointment.id,
        date: appointment.date,
        sentAt: new Date().toISOString(),
      });
      summary.sent += 1;
    } else if (outcome === "skipped") {
      summary.skipped += 1;
    } else {
      summary.failed += 1;
    }
  }

  return summary;
}
