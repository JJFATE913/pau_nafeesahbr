import PricesMenu from "@/components/PricesMenu";
import { business } from "@/lib/business";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prices / Precios",
  description: `Service menu and current rates for ${business.name}. Available in Spanish and English.`,
};

export default function PricesPage() {
  return (
    <Box className="hero-mesh" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <PricesMenu />
      </Container>
    </Box>
  );
}
