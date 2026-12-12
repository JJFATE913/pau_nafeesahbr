import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin";
import {
  appointmentDuration,
  cancelAppointment,
  isClosedDate,
  isPastDate,
  isValidDateIso,
  listAppointmentsForDate,
} from "@/lib/appointments";
import { formatSlotRange } from "@/lib/business";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!isValidDateIso(date)) {
    return NextResponse.json({ error: "Choose a valid date." }, { status: 400 });
  }

  const selected = new Date(`${date}T00:00:00`);
  if (Number.isNaN(selected.getTime()) || isClosedDate(selected) || isPastDate(date)) {
    return NextResponse.json({ error: "That date is not available." }, { status: 400 });
  }

  const appointments = await listAppointmentsForDate(date);
  return NextResponse.json({
    appointments: appointments
      .slice()
      .sort((a, b) => a.time.localeCompare(b.time))
      .map((item) => {
        const durationMinutes = appointmentDuration(item);
        return {
          id: item.id,
          name: item.name,
          phone: item.phone,
          date: item.date,
          time: item.time,
          service: item.service,
          durationMinutes,
          window: formatSlotRange(item.time, durationMinutes),
        };
      }),
  });
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const body = (await request.json()) as { id?: string };
  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json({ error: "Choose an appointment to cancel." }, { status: 400 });
  }

  const canceled = await cancelAppointment(id);
  if (!canceled) {
    return NextResponse.json({ error: "That appointment was not found." }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    canceled: {
      id: canceled.id,
      date: canceled.date,
      time: canceled.time,
      name: canceled.name,
    },
  });
}
