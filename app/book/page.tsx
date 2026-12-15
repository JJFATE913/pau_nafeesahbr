import BookingCalendar from "@/components/BookingCalendar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function BookPage() {
  return (
    <Box className="hero-mesh" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography
          sx={{ letterSpacing: "0.42em", textTransform: "uppercase", color: "info.main", fontSize: 12 }}
        >
          Reserve
        </Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: 34, md: 68 }, mt: 1, mb: 2 }}>
          Book an appointment
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 680, mb: 6, fontSize: 18 }}>
          Select a service, then a studio day (Monday–Saturday). Starts are offered every 30
          minutes for every service — visits still last 30 minutes, one hour, or two hours
          depending on what you book, and any start that would overlap another guest stays closed.
          The studio is open 9:00 AM–5:30 PM, and every service can begin as late as 5:30 PM. Leave
          your name and phone to hold the chair.
        </Typography>
        <BookingCalendar />
      </Container>
    </Box>
  );
}
