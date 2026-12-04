import PriceMenu from "@/components/PriceMenu";
import { business } from "@/lib/business";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prices",
  description: `Service prices for brows, lashes, makeup, packages, and touch-ups at ${business.name}.`,
};

export default function PricesPage() {
  return (
    <Box className="hero-mesh" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <PriceMenu />
      </Container>
    </Box>
  );
}
