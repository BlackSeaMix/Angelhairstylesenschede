// Everything shop-specific lives here. Starting a new pitch? Edit this file only.
//
// Everything below is a placeholder — replace with the real business's
// details. Don't invent plausible-looking data for a real business (address,
// phone, prices); leave it as "TBD" until confirmed rather than guessing.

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
    category: "[Category 1]",
    items: [
      { name: "[Service name]", price: "TBD" },
      { name: "[Service name]", price: "TBD", note: "Optional note, e.g. duration or details" },
      { name: "[Service name]", price: "TBD" },
    ],
  },
  {
    category: "[Category 2]",
    items: [
      { name: "[Service name]", price: "TBD" },
      { name: "[Service name]", price: "TBD" },
    ],
  },
];

export const BOOKING_DEPOSIT_NOTE =
  "[Optional: deposit/cancellation policy, e.g. \"A €X deposit is required to book.\" Delete this line if not applicable.]";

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
