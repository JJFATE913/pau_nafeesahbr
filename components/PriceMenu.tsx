"use client";

import {
  PRICE_CATEGORIES,
  PRICE_COPY,
  priceLabel,
  t,
  type PriceItem,
  type PriceLang,
} from "@/lib/prices";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";

const LANG_KEY = "price-lang";

const cardSx = {
  p: { xs: 2.5, md: 3.5 },
  minWidth: 0,
  borderRadius: 3,
  backgroundColor: "background.paper",
  border: "1px solid rgba(244, 167, 197, 0.14)",
} as const;

function PriceRow({ item, lang }: { item: PriceItem; lang: PriceLang }) {
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          columnGap: 2,
        }}
      >
        <Typography sx={{ minWidth: 0 }}>{t(item.name, lang)}</Typography>
        <Typography
          sx={{
            flexShrink: 0,
            color: "info.main",
            fontWeight: 600,
            letterSpacing: "0.04em",
            textAlign: "right",
            whiteSpace: "nowrap",
          }}
        >
          {priceLabel(item.price, lang)}
        </Typography>
      </Box>
      {item.note ? (
        <Typography color="text.secondary" sx={{ mt: 0.4, fontSize: 13 }}>
          {t(item.note, lang)}
        </Typography>
      ) : null}
    </Box>
  );
}

export default function PriceMenu() {
  const [lang, setLang] = useState<PriceLang>("es");

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "es" || saved === "en") setLang(saved);
  }, []);

  function chooseLang(next: PriceLang) {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
  }

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: { xs: "flex-start", sm: "flex-end" },
          justifyContent: "space-between",
          gap: 2,
          mb: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              letterSpacing: "0.42em",
              textTransform: "uppercase",
              color: "info.main",
              fontSize: 12,
            }}
          >
            {t(PRICE_COPY.kicker, lang)}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: 34, md: 68 }, mt: 1 }}>
            {t(PRICE_COPY.heading, lang)}
          </Typography>
        </Box>
        <ToggleButtonGroup
          exclusive
          value={lang}
          onChange={(_event, next: PriceLang | null) => {
            if (next) chooseLang(next);
          }}
          aria-label={t(PRICE_COPY.language, lang)}
          size="small"
          sx={{
            p: 0.4,
            borderRadius: 999,
            backgroundColor: "rgba(18, 18, 22, 0.72)",
            border: "1px solid rgba(244, 167, 197, 0.22)",
            "& .MuiToggleButtonGroup-grouped": {
              border: 0,
              borderRadius: "999px !important",
              px: 2,
              py: 0.7,
              color: "text.secondary",
              fontSize: 11,
              letterSpacing: "0.12em",
              "&.Mui-selected": {
                color: "white",
                backgroundImage: "linear-gradient(120deg, #E2187A 0%, #8E2AA3 100%)",
                "&:hover": {
                  backgroundImage: "linear-gradient(120deg, #E2187A 0%, #8E2AA3 100%)",
                },
              },
            },
          }}
        >
          <ToggleButton value="es">Español</ToggleButton>
          <ToggleButton value="en">English</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Typography color="text.secondary" sx={{ maxWidth: 680, mb: 6, fontSize: 18 }}>
        {t(PRICE_COPY.intro, lang)}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        {PRICE_CATEGORIES.map((category) => (
          <Box
            key={category.id}
            component="section"
            aria-labelledby={`price-${category.id}`}
            sx={{
              ...cardSx,
              gridColumn: category.id === "paquetes" ? { md: "1 / -1" } : "auto",
            }}
          >
            <Typography
              id={`price-${category.id}`}
              variant="h3"
              sx={{ fontSize: { xs: 28, md: 34 }, mb: category.intro ? 1 : 2.5 }}
            >
              {t(category.title, lang)}
            </Typography>
            {category.intro ? (
              <Typography color="text.secondary" sx={{ mb: 2.5, fontSize: 14 }}>
                {t(category.intro, lang)}
              </Typography>
            ) : null}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns:
                  category.id === "paquetes" ? { xs: "1fr", sm: "1fr 1fr" } : "1fr",
                columnGap: 4,
                rowGap: 1.6,
              }}
            >
              {category.items.map((item) => (
                <PriceRow key={item.name.es} item={item} lang={lang} />
              ))}
            </Box>

            {category.extras?.length ? (
              <>
                <Divider sx={{ my: 2.25, borderColor: "rgba(244, 167, 197, 0.14)" }} />
                <Stack spacing={1.4}>
                  {category.extras.map((item) => (
                    <PriceRow key={item.name.es} item={item} lang={lang} />
                  ))}
                </Stack>
              </>
            ) : null}

            {category.footnote ? (
              <Typography color="text.secondary" sx={{ mt: 2.25, fontSize: 13, fontStyle: "italic" }}>
                {t(category.footnote, lang)}
              </Typography>
            ) : null}
          </Box>
        ))}
      </Box>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ mt: 6, alignItems: "flex-start" }}
      >
        <Button href="/book" variant="contained">
          {t(PRICE_COPY.book, lang)}
        </Button>
      </Stack>
    </>
  );
}
