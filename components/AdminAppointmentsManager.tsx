"use client";

import { CLOSED_WEEKDAYS } from "@/lib/business";
import { readJson, type ApiError } from "@/lib/api-client";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { useState } from "react";

type AdminAppointment = {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  service: string;
  durationMinutes: number;
  window: string;
};

export default function AdminAppointmentsManager() {
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
  const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function loadAppointments(value: Dayjs) {
    const nextDate = value.format("YYYY-MM-DD");
    setSelectedDate(value);
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/appointments?date=${nextDate}`, {
        credentials: "include",
      });
      const data = await readJson<ApiError & { appointments?: AdminAppointment[] }>(response);
      if (!response.ok) throw new Error(data.error || "Unable to load appointments");
      setAppointments(data.appointments ?? []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to load appointments");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }

  async function cancelAppointment(item: AdminAppointment) {
    const confirmed = window.confirm(
      `Cancel ${item.name}'s appointment on ${item.date} at ${item.window}? Only this booking will be removed.`,
    );
    if (!confirmed) return;

    setBusyId(item.id);
    setError(null);
    setMessage(null);
    try {
      const response = await fetch("/api/admin/appointments", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id: item.id }),
      });
      const data = await readJson<ApiError & { ok?: boolean }>(response);
      if (!response.ok) throw new Error(data.error || "Unable to cancel appointment");
      setAppointments((current) => current.filter((entry) => entry.id !== item.id));
      setMessage(`Canceled ${item.name}'s ${item.window} visit. Other bookings are unchanged.`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to cancel appointment");
    } finally {
      setBusyId(null);
    }
  }

  const shouldDisableDate = (value: Dayjs) => {
    return (
      (CLOSED_WEEKDAYS as readonly number[]).includes(value.day()) ||
      value.isBefore(dayjs(), "day")
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Stack spacing={3}>
        <Typography color="text.secondary" sx={{ maxWidth: 640 }}>
          Choose a studio day to see guest bookings. Cancel removes only that appointment and frees
          its chair times — every other booking stays on the calendar.
        </Typography>
        {error ? <Alert severity="error">{error}</Alert> : null}
        {message ? <Alert severity="success">{message}</Alert> : null}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "auto 1fr" },
            gap: 4,
            alignItems: "start",
          }}
        >
          <Box
            sx={{
              border: "1px solid rgba(244, 167, 197, 0.2)",
              borderRadius: 3,
              overflow: "hidden",
              background:
                "linear-gradient(180deg, rgba(226,24,122,0.08) 0%, rgba(142,42,163,0.08) 100%)",
              "& .MuiDateCalendar-root": {
                width: "100%",
                maxWidth: { xs: "100%", md: 360 },
              },
            }}
          >
            <DateCalendar
              value={selectedDate}
              onChange={(value) => {
                if (value) void loadAppointments(value);
              }}
              shouldDisableDate={shouldDisableDate}
              disablePast
            />
          </Box>
          <Box sx={{ minWidth: 0, width: "100%" }}>
            <Typography variant="h4" sx={{ mb: 1 }}>
              {selectedDate ? selectedDate.format("dddd, MMMM D") : "Choose a date"}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              {selectedDate
                ? appointments.length
                  ? `${appointments.length} booking${appointments.length === 1 ? "" : "s"} on this day`
                  : "No guest bookings on this day"
                : "Select a day to review or cancel appointments."}
            </Typography>
            {loading ? (
              <CircularProgress size={28} />
            ) : selectedDate ? (
              <Stack spacing={1.5}>
                {appointments.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      p: { xs: 2, md: 2.5 },
                      borderRadius: 2,
                      border: "1px solid rgba(244, 167, 197, 0.2)",
                      backgroundColor: "background.paper",
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "minmax(0, 1fr) auto" },
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="h5" sx={{ fontSize: { xs: 20, md: 24 } }}>
                        {item.window}
                      </Typography>
                      <Typography sx={{ mt: 0.5 }}>{item.name}</Typography>
                      <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                        {item.service || "Appointment"} · {item.phone}
                      </Typography>
                    </Box>
                    <Button
                      color="inherit"
                      variant="outlined"
                      disabled={busyId === item.id}
                      onClick={() => void cancelAppointment(item)}
                      sx={{ justifySelf: { sm: "end" } }}
                    >
                      {busyId === item.id ? "Canceling…" : "Cancel appointment"}
                    </Button>
                  </Box>
                ))}
              </Stack>
            ) : null}
          </Box>
        </Box>
      </Stack>
    </LocalizationProvider>
  );
}
