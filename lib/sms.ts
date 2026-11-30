import { appointmentDuration, type Appointment } from "@/lib/appointments";
import { business, formatSlotRange } from "@/lib/business";
import { calendarPageUrl } from "@/lib/calendar";
import { runtimeString } from "@/lib/cloudflare";
import { isSmsOptedOut } from "@/lib/sms-opt-out";
import { toE164 } from "@/lib/site";

export type SmsResult = {
  client: boolean;
  studio: boolean;
  skipped: boolean;
  clientOptedOut?: boolean;
  clientDeclined?: boolean;
  error?: string;
};

function twilioConfig() {
  const accountSid = runtimeString("TWILIO_ACCOUNT_SID");
  const authToken = runtimeString("TWILIO_AUTH_TOKEN");
  const fromNumber = runtimeString("TWILIO_PHONE_NUMBER");
  const studioPhone =
    runtimeString("OWNER_PHONE") || runtimeString("STUDIO_PHONE") || business.phoneE164;
  if (!accountSid || !authToken || !fromNumber) return null;
  return { accountSid, authToken, fromNumber, studioPhone };
}

async function sendTwilioSms(to: string, body: string) {
  const config = twilioConfig();
  if (!config) throw new Error("SMS is not configured.");
  const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${config.accountSid}/Messages.json`;
  const payload = new URLSearchParams({
    To: toE164(to),
    From: toE164(config.fromNumber),
    Body: body,
  });
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${config.accountSid}:${config.authToken}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: payload,
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text.slice(0, 280) || "Twilio could not send the text.");
  }
}

export async function sendAppointmentTexts(appointment: Appointment): Promise<SmsResult> {
  const config = twilioConfig();
  if (!config) {
    return {
      client: false,
      studio: false,
      skipped: true,
      error: "SMS is optional. Add Twilio credentials to text the guest and the studio.",
    };
  }

  const when = formatSlotRange(appointment.time, appointmentDuration(appointment));
  const service = appointment.service || "service to confirm";
  const page = calendarPageUrl(appointment.id);
  const clientBody = `${business.name}: you're confirmed for ${service} on ${appointment.date} ${when}. Add it to your calendar here: ${page}\nReply STOP to opt out of appointment texts. Reply HELP for help. Msg & data rates may apply.`;
  const studioBody = `New booking — ${appointment.name} (${appointment.phone}) for ${service} on ${appointment.date} ${when}. Add to your calendar: ${page}`;

  const result: SmsResult = { client: false, studio: false, skipped: false };

  if (!appointment.smsConsentAt) {
    result.clientDeclined = true;
  } else if (await isSmsOptedOut(appointment.phone)) {
    result.clientOptedOut = true;
  } else {
    try {
      await sendTwilioSms(appointment.phone, clientBody);
      result.client = true;
    } catch (error) {
      result.error = error instanceof Error ? error.message : "Client text failed.";
    }
  }

  if (!(await isSmsOptedOut(config.studioPhone))) {
    try {
      await sendTwilioSms(config.studioPhone, studioBody);
      result.studio = true;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Studio text failed.";
      result.error = result.error ? `${result.error} ${message}` : message;
    }
  }

  return result;
}

export type ReminderOutcome = "sent" | "skipped" | "failed";

export async function sendAppointmentReminder(appointment: Appointment): Promise<ReminderOutcome> {
  const config = twilioConfig();
  if (!config) return "failed";
  if (!appointment.smsConsentAt) return "skipped";
  if (await isSmsOptedOut(appointment.phone)) return "skipped";

  const when = formatSlotRange(appointment.time, appointmentDuration(appointment));
  const service = appointment.service || "your appointment";
  const page = calendarPageUrl(appointment.id);
  const body = `${business.name} reminder: ${service} tomorrow ${appointment.date} ${when}. Calendar: ${page}\nReply STOP to opt out of appointment texts. Reply HELP for help. Msg & data rates may apply.`;

  try {
    await sendTwilioSms(appointment.phone, body);
    return "sent";
  } catch {
    return "failed";
  }
}
