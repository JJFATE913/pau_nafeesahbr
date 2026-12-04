import { BOOKING_SERVICES, formatDuration } from "@/lib/business";

export type PriceItem = {
  id: string;
  label: string;
  durationMinutes: number;
  durationLabel: string;
  /** Display amount or guidance when a fixed menu price is not published. */
  rate: string;
  note?: string;
};

const RATE_BY_SERVICE: Record<string, { rate: string; note?: string }> = {
  "powder-brows": {
    rate: "Ask for current rate",
    note: "Soft shaded brows with clean prep — confirm pricing when you book.",
  },
  "brow-epilation": {
    rate: "Ask for current rate",
  },
  "brow-lamination": {
    rate: "Ask for current rate",
  },
  "lash-lift": {
    rate: "Ask for current rate",
  },
  "lash-extensions": {
    rate: "$100–$130",
    note: "Any style. Combo and promo pricing can vary — confirm when you book.",
  },
  other: {
    rate: "Ask for current rate",
    note: "Tell us what you need and we will quote the visit before you hold the chair.",
  },
};

export const PRICE_MENU: PriceItem[] = BOOKING_SERVICES.map((service) => {
  const pricing = RATE_BY_SERVICE[service.id] ?? { rate: "Ask for current rate" };
  return {
    id: service.id,
    label: service.label,
    durationMinutes: service.durationMinutes,
    durationLabel: formatDuration(service.durationMinutes),
    rate: pricing.rate,
    note: pricing.note,
  };
});
