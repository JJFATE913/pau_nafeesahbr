export type PriceLang = "es" | "en";

export type Copy = {
  es: string;
  en: string;
};

export type PriceItem = {
  name: Copy;
  price: string | Copy;
  note?: Copy;
};

export type PriceCategory = {
  id: string;
  title: Copy;
  intro?: Copy;
  items: PriceItem[];
  extras?: PriceItem[];
  footnote?: Copy;
};

export const PRICE_COPY = {
  kicker: { es: "Menú", en: "Menu" },
  heading: { es: "Precios", en: "Prices" },
  intro: {
    es: "Precios actuales de cejas, pestañas, maquillaje, paquetes y retoques. Los paquetes combinan servicios a un precio fijo. Los extras y los retoques de 4 semanas o más dependen del estado del trabajo.",
    en: "Current studio rates for brows, lashes, makeup, packages, and touch-ups. Packages combine services at a set price. Add-ons and four-week-or-later retouches depend on the work in the chair.",
  },
  book: { es: "Reservar cita", en: "Book an appointment" },
  language: { es: "Idioma de la lista", en: "Price list language" },
} as const;

export const PRICE_CATEGORIES: PriceCategory[] = [
  {
    id: "cejas",
    title: { es: "Cejas", en: "Brows" },
    items: [
      {
        name: { es: "Depilación", en: "Depilation" },
        price: "$15",
        note: { es: "$10 cada dos semanas", en: "$10 every two weeks" },
      },
      {
        name: { es: "Tinte henna (incluye depilación)", en: "Henna brow tint (plus epilation)" },
        price: "$40",
      },
      {
        name: { es: "Laminado de cejas", en: "Brow lamination" },
        price: "$35",
      },
      {
        name: { es: "Laminado + depilación", en: "Brow lamination + depilation" },
        price: "$40",
      },
      {
        name: { es: "Laminado + tinte", en: "Brow lamination + tint" },
        price: "$45",
      },
      { name: { es: "Powder Brows", en: "Powder Brows" }, price: "$175" },
    ],
  },
  {
    id: "pestanas",
    title: { es: "Pestañas", en: "Lashes" },
    items: [
      {
        name: { es: "Clásicas, YY y volumen tecnológico", en: "Classic, YY, and tech volume" },
        price: "$80",
      },
      {
        name: { es: "Híbridas y wispy", en: "Hybrid and wispy sets" },
        price: { es: "comienzan en $85", en: "from $85" },
      },
      {
        name: { es: "Lifting (incluye tinte)", en: "Lash lift (includes tint)" },
        price: "$45",
      },
    ],
  },
  {
    id: "maquillajes",
    title: { es: "Maquillajes", en: "Makeup" },
    intro: {
      es: "Incluye retoque de lipstick y pestañas.",
      en: "Includes lipstick and lash touch-up.",
    },
    items: [{ name: { es: "Empiezan en", en: "Starting at" }, price: "$70" }],
  },
  {
    id: "paquetes",
    title: { es: "Paquetes", en: "Packages" },
    items: [
      { name: { es: "Depilación + fullset", en: "Depilation + full set" }, price: "$90" },
      {
        name: { es: "Depilación + henna + fullset", en: "Depilation + henna + full set" },
        price: "$110",
      },
      { name: { es: "Lami + fullset", en: "Lamination + full set" }, price: "$100" },
      {
        name: { es: "Lami + depilación + fullset", en: "Lamination + depilation + full set" },
        price: "$110",
      },
      {
        name: { es: "Lami + depilación + tinte + fullset", en: "Lamination + depilation + tint + full set" },
        price: "$115",
      },
      { name: { es: "Lash lift + depilación", en: "Lash lift + depilation" }, price: "$55" },
      {
        name: { es: "Depilación + lami + lift", en: "Depilation + lamination + lash lift" },
        price: "$70",
      },
      {
        name: { es: "Depilación + lami + tinte + lift", en: "Depilation + lamination + tint + lash lift" },
        price: "$80",
      },
      {
        name: { es: "Lash lift + depilación + henna", en: "Lash lift + depilation + henna" },
        price: "$75",
      },
      { name: { es: "Powder Brows + fullset", en: "Powder Brows + full set" }, price: "$245" },
      { name: { es: "Powder Brows + lash lift", en: "Powder Brows + lash lift" }, price: "$210" },
    ],
  },
  {
    id: "retoques",
    title: { es: "Retoques", en: "Touch-ups" },
    items: [
      { name: { es: "Extensiones 2 semanas", en: "Extensions 2 weeks" }, price: "$45" },
      {
        name: { es: "Extensiones 2 semanas wispy", en: "Extensions 2 weeks wispy" },
        price: { es: "desde $55", en: "from $55" },
      },
      { name: { es: "Extensiones 3 semanas", en: "Extensions 3 weeks" }, price: "$50" },
      {
        name: { es: "Extensiones 3 semanas wispy", en: "Extensions 3 weeks wispy" },
        price: { es: "desde $60", en: "from $60" },
      },
      {
        name: { es: "Extensiones + henna", en: "Extensions + henna" },
        price: "$65 – $85",
        note: {
          es: "Depende del estilo y el tiempo de retoque",
          en: "Depends on the style and fill time",
        },
      },
    ],
    extras: [
      {
        name: { es: "Añadir depilación de cejas", en: "Add brow depilation" },
        price: "$5 – $10",
      },
      {
        name: { es: "Añadir depilación de bozo y barbilla", en: "Add upper lip and chin depilation" },
        price: "$3 – $5",
      },
    ],
    footnote: {
      es: "Trabajos de 4 semanas en adelante varían dependiendo del estado en el que se encuentre.",
      en: "Work from 4 weeks on varies depending on the condition of the set.",
    },
  },
];

export function t(copy: Copy, lang: PriceLang) {
  return copy[lang];
}

export function priceLabel(price: string | Copy, lang: PriceLang) {
  return typeof price === "string" ? price : price[lang];
}
