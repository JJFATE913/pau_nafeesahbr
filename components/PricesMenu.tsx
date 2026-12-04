"use client";

import { business } from "@/lib/business";
import { PRICE_COPY, type PriceLocale } from "@/lib/prices";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useState } from "react";

const priceSx = {
  fontFamily: "var(--font-cormorant), serif",
  fontSize: { xs: 20, md: 24 },
  letterSpacing: "0.04em",
  color: "info.main",
  whiteSpace: { xs: "normal", sm: "nowrap" },
  textAlign: { xs: "left", sm: "right" },
} as const;

export default function PricesMenu() {
  const [locale, setLocale] = useState<PriceLocale>("es");
  const copy = PRICE_COPY[locale];

  return (
    <>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          mb: 4,
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography
            sx={{ letterSpacing: "0.42em", textTransform: "uppercase", color: "info.main", fontSize: 12 }}
          >
            {copy.kicker}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: 34, md: 68 }, mt: 1 }}>
            {copy.title}
          </Typography>
        </Box>
        <ToggleButtonGroup
          exclusive
          value={locale}
          onChange={(_, next: PriceLocale | null) => {
            if (next) setLocale(next);
          }}
          aria-label={locale === "es" ? "Idioma" : "Language"}
          sx={{
            alignSelf: { xs: "stretch", sm: "flex-start" },
            mt: { sm: 4 },
            border: "1px solid rgba(244, 167, 197, 0.28)",
            borderRadius: 999,
            overflow: "hidden",
            "& .MuiToggleButton-root": {
              border: 0,
              px: 2.5,
              py: 1,
              textTransform: "none",
              letterSpacing: "0.06em",
              color: "text.secondary",
              "&.Mui-selected": {
                color: "white",
                backgroundImage: "linear-gradient(120deg, #E2187A, #8E2AA3)",
              },
              "&.Mui-selected:hover": {
                backgroundImage: "linear-gradient(120deg, #E2187A, #8E2AA3)",
              },
            },
          }}
        >
          <ToggleButton value="es">{copy.toggleEs}</ToggleButton>
          <ToggleButton value="en">{copy.toggleEn}</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <Typography color="text.secondary" sx={{ maxWidth: 720, mb: 5, fontSize: 18 }}>
        {copy.intro}
      </Typography>

      <Stack spacing={{ xs: 5, md: 6 }} sx={{ maxWidth: 860 }}>
        {copy.sections.map((section) => (
          <Box key={section.title}>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: 28, md: 36 },
                mb: section.intro ? 1 : 2,
                color: "info.main",
              }}
            >
              {section.title}
            </Typography>
            {section.intro ? (
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                {section.intro}
              </Typography>
            ) : null}
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                m: 0,
                p: 0,
                borderTop: "1px solid rgba(244, 167, 197, 0.18)",
              }}
            >
              {section.items.map((item) => (
                <Box
                  component="li"
                  key={`${section.title}-${item.name}`}
                  sx={{
                    py: { xs: 1.75, md: 2.1 },
                    borderBottom: "1px solid rgba(244, 167, 197, 0.18)",
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "minmax(0, 1fr) auto" },
                    gap: { xs: 0.75, sm: 3 },
                    alignItems: "baseline",
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: { xs: 17, md: 19 } }}>{item.name}</Typography>
                    {item.detail ? (
                      <Typography color="text.secondary" sx={{ mt: 0.5, fontSize: 14 }}>
                        {item.detail}
                      </Typography>
                    ) : null}
                  </Box>
                  <Typography sx={priceSx}>{item.price}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Stack>

      <Stack spacing={1.25} sx={{ mt: 4, maxWidth: 860 }}>
        {copy.footnotes.map((note) => (
          <Typography key={note} color="text.secondary" sx={{ fontSize: 15 }}>
            * {note}
          </Typography>
        ))}
      </Stack>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ mt: 6, alignItems: "flex-start" }}
      >
        <Button href="/book" variant="contained">
          {copy.book}
        </Button>
        <Button href={business.phoneHref} variant="outlined" color="inherit">
          {copy.call} {business.phoneDisplay}
        </Button>
      </Stack>
    </>
  );
}
