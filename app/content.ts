// Everything shop-specific lives here. Starting a new pitch? Edit this file only.
//
// Everything below is a placeholder — replace with the real business's
// details. Don't invent plausible-looking data for a real business (address,
// phone, prices); leave it as "TBD" until confirmed rather than guessing.
//
// SERVICE_CATEGORIES prices are estimates carried over from the Kvitka
// Centrum salon's "Hair" price-list category (another Enschede salon) as a
// placeholder starting point — not confirmed with Angel Hairstyles. Replace
// with their real prices once available.

export const SHOP_NAME = "Angel Hairstyles";
export const TAGLINE = "Hairstyling with a heavenly touch";
export const HERO_EYEBROW = "Book your appointment online";
export const HERO_DESCRIPTION = `${SHOP_NAME} is a neighborhood hair salon in Enschede, where every visit is treated like a little piece of heaven.`;

export const PHONE_DISPLAY = "06 16 50 99 84";
export const PHONE_TEL = "tel:+31616509984";
export const ADDRESS = "Pathmossingel 1E, 7513 CA Enschede";

export const SERVICE_CATEGORIES: {
  category: string;
  items: { name: string; price: string; note?: string }[];
}[] = [
  {
    category: "Haircuts",
    items: [
      { name: "Woman's Haircut", price: "€50–65 (estimate)" },
      { name: "Man's Haircut", price: "€25 (estimate)" },
      { name: "Children's Haircut", price: "€20 (estimate)" },
    ],
  },
  {
    category: "Color & Treatments",
    items: [
      {
        name: "Coloring (single color, root touch-up, highlights, balayage, AirTouch, toning)",
        price: "On request",
        note: "Depends on hair length/thickness — send a photo via DM for a quote",
      },
      {
        name: "Treatments (keratin straightening, hair botox, nanoplastic, cold restoration)",
        price: "On request",
        note: "Depends on hair length/thickness — send a photo via DM for a quote",
      },
    ],
  },
];

export const BOOKING_DEPOSIT_NOTE =
  "A €30 deposit is required to book (estimate — to confirm). If you cancel with less than 48 hours' notice, it's non-refundable.";

// Drives the bookable time-slot picker and the Google Calendar conflict
// check — placeholder defaults, match these to the real salon's hours and
// typical appointment length.
export const BOOKING_HOURS = { start: "10:00", end: "18:00" };
export const BOOKING_SLOT_MINUTES = 30;
export const BOOKING_DURATION_MINUTES = 60;

export const GALLERY_ITEMS: { src: string | null; alt: string }[] = [
  { src: null, alt: "[Photo]" },
  { src: null, alt: "[Photo]" },
  { src: null, alt: "[Photo]" },
  { src: null, alt: "[Photo]" },
  { src: null, alt: "[Photo]" },
  { src: null, alt: "[Photo]" },
];

export const HOURS = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "10am–6pm" },
  { day: "Wednesday", time: "10am–6pm" },
  { day: "Thursday", time: "10am–6pm" },
  { day: "Friday", time: "10am–6pm" },
  { day: "Saturday", time: "10am–5pm" },
  { day: "Sunday", time: "Closed" },
];

export const REVIEWS: { quote: string; name: string }[] = [];
