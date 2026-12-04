import { business } from "@/lib/business";
import { PRICE_MENU } from "@/lib/prices";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prices",
  description: `Service menu and visit lengths for ${business.name}. Confirm current rates when you book.`,
};

export default function PricesPage() {
  return (
    <Box className="hero-mesh" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography
          sx={{ letterSpacing: "0.42em", textTransform: "uppercase", color: "info.main", fontSize: 12 }}
        >
          Menu
        </Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: 34, md: 68 }, mt: 1, mb: 2 }}>
          {business.shortName} prices
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 680, mb: 6, fontSize: 18 }}>
          Visit lengths for every service you can book online. Amounts can change — call or text{" "}
          {business.phoneDisplay} to confirm before you reserve, or book a start and we will confirm
          with you.
        </Typography>

        <Box
          component="ul"
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            maxWidth: 820,
            borderTop: "1px solid rgba(244, 167, 197, 0.18)",
          }}
        >
          {PRICE_MENU.map((item) => (
            <Box
              component="li"
              key={item.id}
              sx={{
                py: { xs: 2.5, md: 3 },
                borderBottom: "1px solid rgba(244, 167, 197, 0.18)",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "minmax(0, 1fr) auto" },
                gap: { xs: 1, sm: 3 },
                alignItems: "baseline",
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h4" sx={{ fontSize: { xs: 26, md: 32 } }}>
                  {item.label}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.75 }}>
                  {item.durationLabel}
                  {item.note ? ` · ${item.note}` : ""}
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: { xs: 22, md: 28 },
                  letterSpacing: "0.04em",
                  color: "info.main",
                  whiteSpace: "nowrap",
                }}
              >
                {item.rate}
              </Typography>
            </Box>
          ))}
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ mt: 6, alignItems: "flex-start" }}
        >
          <Button href="/book" variant="contained">
            Book an appointment
          </Button>
          <Button href={business.phoneHref} variant="outlined" color="inherit">
            Call {business.phoneDisplay}
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
