export type PriceLocale = "es" | "en";

export type PriceLine = {
  name: string;
  price: string;
  /** Extra line under the item, e.g. package add-ons or makeup note. */
  detail?: string;
};

export type PriceSection = {
  title: string;
  intro?: string;
  items: PriceLine[];
};

export type PriceCopy = {
  kicker: string;
  title: string;
  intro: string;
  toggleEs: string;
  toggleEn: string;
  book: string;
  call: string;
  sections: PriceSection[];
  footnotes: string[];
};

export const PRICE_COPY: Record<PriceLocale, PriceCopy> = {
  es: {
    kicker: "Menú",
    title: "Precios",
    intro:
      "Todos los paquetes son individuales. Confirma el servicio al reservar; los retoques de cuatro semanas en adelante pueden variar.",
    toggleEs: "Español",
    toggleEn: "English",
    book: "Reservar cita",
    call: "Llamar",
    sections: [
      {
        title: "Cejas",
        items: [
          {
            name: "Depilación",
            price: "$15",
            detail: "$10 cada dos semanas",
          },
          {
            name: "Tinte en henna (más epilación)",
            price: "$40",
          },
          {
            name: "Brow lamination",
            price: "$35",
            detail: "+ depilación $40 · + tinte $45",
          },
          {
            name: "Powder Brows",
            price: "$175",
          },
        ],
      },
      {
        title: "Pestañas",
        items: [
          {
            name: "Clásicas, YY y volumen tecnológico",
            price: "$80",
          },
          {
            name: "Híbridas y wispy sets",
            price: "desde $85",
          },
          {
            name: "Lifting (incluye tinte)",
            price: "$45",
          },
        ],
      },
      {
        title: "Maquillajes",
        items: [
          {
            name: "Maquillaje",
            price: "desde $70",
            detail: "Incluye retoque de lipstick y pestañas",
          },
        ],
      },
      {
        title: "Paquetes",
        intro: "Todos los paquetes son individuales.",
        items: [
          { name: "Depilación + fullset", price: "$90" },
          { name: "Depilación + henna + fullset", price: "$110" },
          { name: "Lami + fullset", price: "$100" },
          { name: "Lami + depilación + fullset", price: "$110" },
          { name: "Lami + depilación + tinte + fullset", price: "$115" },
          { name: "Lash lift + depilación", price: "$55" },
          { name: "Depilación + lami + lift", price: "$70" },
          { name: "Depilación + lami + tinte + lift", price: "$80" },
          { name: "Lash lift + depilación + henna", price: "$75" },
          { name: "Powder Brows + fullset", price: "$245" },
          { name: "Powder Brows + lash lift", price: "$210" },
        ],
      },
      {
        title: "Retoques",
        items: [
          { name: "Extensiones 2 semanas", price: "$45" },
          { name: "Extensiones 2 semanas wispy", price: "desde $55" },
          { name: "Extensiones 3 semanas", price: "$50" },
          { name: "Extensiones 3 semanas wispy", price: "desde $60" },
          {
            name: "Extensiones + henna",
            price: "$65–$85",
            detail: "Dependiendo el estilo y tiempo de retoque",
          },
          { name: "Añadir depilación de cejas", price: "$5–$10" },
          { name: "Añadir depilación de bozo y barbilla", price: "$3–$5" },
        ],
      },
    ],
    footnotes: [
      "Trabajos de 4 semanas en adelante varían dependiendo del estado en el que se encuentre.",
    ],
  },
  en: {
    kicker: "Menu",
    title: "Prices",
    intro:
      "All packages are individual. Confirm the service when you book; touch-ups from four weeks onward can vary.",
    toggleEs: "Español",
    toggleEn: "English",
    book: "Book an appointment",
    call: "Call",
    sections: [
      {
        title: "Brows",
        items: [
          {
            name: "Epilation",
            price: "$15",
            detail: "$10 every two weeks",
          },
          {
            name: "Henna tint (plus epilation)",
            price: "$40",
          },
          {
            name: "Brow lamination",
            price: "$35",
            detail: "+ epilation $40 · + tint $45",
          },
          {
            name: "Powder Brows",
            price: "$175",
          },
        ],
      },
      {
        title: "Lashes",
        items: [
          {
            name: "Classic, YY, and technological volume",
            price: "$80",
          },
          {
            name: "Hybrid and wispy sets",
            price: "from $85",
          },
          {
            name: "Lifting (includes tint)",
            price: "$45",
          },
        ],
      },
      {
        title: "Makeup",
        items: [
          {
            name: "Makeup",
            price: "from $70",
            detail: "Includes lipstick touch-up and lashes",
          },
        ],
      },
      {
        title: "Packages",
        intro: "All packages are individual.",
        items: [
          { name: "Epilation + fullset", price: "$90" },
          { name: "Epilation + henna + fullset", price: "$110" },
          { name: "Lami + fullset", price: "$100" },
          { name: "Lami + epilation + fullset", price: "$110" },
          { name: "Lami + epilation + tint + fullset", price: "$115" },
          { name: "Lash lift + epilation", price: "$55" },
          { name: "Epilation + lami + lift", price: "$70" },
          { name: "Epilation + lami + tint + lift", price: "$80" },
          { name: "Lash lift + epilation + henna", price: "$75" },
          { name: "Powder Brows + fullset", price: "$245" },
          { name: "Powder Brows + lash lift", price: "$210" },
        ],
      },
      {
        title: "Touch-ups",
        items: [
          { name: "Extensions 2 weeks", price: "$45" },
          { name: "Extensions 2 weeks wispy", price: "from $55" },
          { name: "Extensions 3 weeks", price: "$50" },
          { name: "Extensions 3 weeks wispy", price: "from $60" },
          {
            name: "Extensions + henna",
            price: "$65–$85",
            detail: "Depending on style and touch-up timing",
          },
          { name: "Add brow epilation", price: "$5–$10" },
          { name: "Add upper lip and chin epilation", price: "$3–$5" },
        ],
      },
    ],
    footnotes: [
      "Work from 4 weeks onward varies depending on the condition of the set.",
    ],
  },
};
