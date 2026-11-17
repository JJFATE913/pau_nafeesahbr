import AddToCalendarButtons from "@/components/AddToCalendarButtons";
import { appointmentDuration, getAppointmentById } from "@/lib/appointments";
import { business, formatSlotRange } from "@/lib/business";
import { calendarLinks } from "@/lib/calendar";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import dayjs from "dayjs";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function BookingConfirmedPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ texts?: string }>;
}) {
  const { id } = await params;
  const { texts } = await searchParams;
  const appointment = await getAppointmentById(id);
  if (!appointment) notFound();

  const guestLinks = calendarLinks(appointment, "guest");
  const studioLinks = calendarLinks(appointment, "studio");
  const when = dayjs(`${appointment.date}T${appointment.time}`).format("dddd, MMMM D, YYYY");

  return (
    <Box className="hero-mesh" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="md">
        <Typography
          sx={{ letterSpacing: "0.42em", textTransform: "uppercase", color: "info.main", fontSize: 12 }}
        >
          Confirmed
        </Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: 42, md: 64 }, mt: 1, mb: 2 }}>
          You are on the book
        </Typography>
        {texts === "sent" ? (
          <Alert severity="success" sx={{ mb: 3 }}>
            Confirmation texts were sent to you and to the studio.
          </Alert>
        ) : null}
        {texts === "partial" ? (
          <Alert severity="warning" sx={{ mb: 3 }}>
            The appointment is booked, but one of the confirmation texts did not send. Please call
            the studio if you do not receive a message.
          </Alert>
        ) : null}
        {texts === "setup" ? (
          <Alert severity="info" sx={{ mb: 3 }}>
            The appointment is booked. Confirmation texts are optional and are not connected yet.
            Call or text the studio at {business.phoneDisplay} if you need to change this visit.
          </Alert>
        ) : null}
        {texts === "opted-out" ? (
          <Alert severity="info" sx={{ mb: 3 }}>
            The appointment is booked. We did not text this number because it is opted out of
            appointment messages. Call {business.phoneDisplay} if you need this visit confirmed, or{" "}
            <Link href="/sms-opt-out" color="inherit" underline="always">
              opt back in
            </Link>
            .
          </Alert>
        ) : null}
        {texts === "no-sms" ? (
          <Alert severity="info" sx={{ mb: 3 }}>
            The appointment is booked. We did not send a confirmation text because SMS was not
            selected. Call {business.phoneDisplay} if you need this visit confirmed.
          </Alert>
        ) : null}

        <Typography color="text.secondary" sx={{ fontSize: 18, mb: 4 }}>
          {appointment.name}, we have {when} at{" "}
          {formatSlotRange(appointment.time, appointmentDuration(appointment))}
          {appointment.service ? ` for ${appointment.service}` : ""} held at {business.name}.{" "}
          {texts === "sent"
            ? "A confirmation text was sent to your phone and to the studio. Reply STOP on that text to opt out of appointment messages."
            : texts === "no-sms"
              ? "Keep this page to add the visit to a calendar. No confirmation text was sent."
              : texts === "opted-out"
                ? "Keep this page to add the visit to a calendar. This number is opted out of appointment texts."
                : texts === "partial"
                  ? "Please keep this page — one of the confirmation texts may not have arrived."
                  : `Keep this page to add the visit to a calendar. You can also call or text the studio at ${business.phoneDisplay}.`}{" "}
          Use the buttons below to add it to Google, Outlook, or Apple Calendar.
        </Typography>

        <Box
          sx={{
            p: { xs: 2.5, md: 4 },
            mb: 3,
            borderRadius: 3,
            backgroundColor: "background.paper",
            border: "1px solid rgba(244, 167, 197, 0.22)",
          }}
        >
          <Typography variant="h5" sx={{ mb: 2 }}>
            Guest calendar
          </Typography>
          <AddToCalendarButtons links={guestLinks} audience="guest" />
        </Box>

        <Box
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: 3,
            backgroundColor: "background.paper",
            border: "1px solid rgba(244, 167, 197, 0.22)",
          }}
        >
          <Typography variant="h5" sx={{ mb: 1 }}>
            Studio calendar
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            For {business.name} — labeled with the guest name so it is easy to spot in your calendar.
          </Typography>
          <AddToCalendarButtons links={studioLinks} audience="studio" />
        </Box>
      </Container>
    </Box>
  );
}
