"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Phone, MapPin, Clock, Menu, X, Star, Sparkles } from "lucide-react";
import {
  SHOP_NAME,
  TAGLINE,
  HERO_EYEBROW,
  HERO_DESCRIPTION,
  PHONE_DISPLAY,
  PHONE_TEL,
  ADDRESS,
  SERVICE_CATEGORIES,
  BOOKING_DEPOSIT_NOTE,
  BOOKING_DURATION_MINUTES,
  GALLERY_ITEMS,
  HOURS,
  REVIEWS,
} from "./content";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#booking", label: "Book Now" },
  { href: "#hours", label: "Hours & Location" },
  { href: "#contact", label: "Contact" },
];

type BookingStatus = "idle" | "submitting" | "success" | "error";
type Slot = { time: string; available: boolean };

declare global {
  interface Window {
    grecaptcha?: {
      render: (container: string, opts: { sitekey: string }) => number;
      getResponse: (widgetId?: number) => string;
      reset: (widgetId?: number) => void;
    };
    onRecaptchaLoad?: () => void;
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

function addToGoogleCalendarUrl(service: string, date: string, time: string): string {
  const start = new Date(`${date}T${time}:00`);
  const end = new Date(start.getTime() + BOOKING_DURATION_MINUTES * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${service} at ${SHOP_NAME}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `Booked via the ${SHOP_NAME} website.`,
    location: ADDRESS,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<BookingStatus>("idle");
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [lastBooking, setLastBooking] = useState<{ service: string; date: string; time: string } | null>(null);
  const recaptchaWidgetId = useRef<number | null>(null);

  if (typeof window !== "undefined" && RECAPTCHA_SITE_KEY) {
    window.onRecaptchaLoad = () => {
      if (window.grecaptcha && recaptchaWidgetId.current === null) {
        recaptchaWidgetId.current = window.grecaptcha.render("recaptcha-container", {
          sitekey: RECAPTCHA_SITE_KEY,
        });
      }
    };
  }

  async function refreshSlots(date: string) {
    if (!date) {
      setSlots([]);
      return;
    }
    setSlotsLoading(true);
    try {
      const res = await fetch(`/api/availability?date=${date}`);
      const data = await res.json().catch(() => ({}));
      setSlots(res.ok ? data.slots ?? [] : []);
    } catch {
      setSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  }

  useEffect(() => {
    refreshSlots(bookingDate);
  }, [bookingDate]);

  async function handleBookingSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    let captchaToken = "";
    if (RECAPTCHA_SITE_KEY) {
      captchaToken = window.grecaptcha?.getResponse(recaptchaWidgetId.current ?? undefined) ?? "";
      if (!captchaToken) {
        setBookingStatus("error");
        setBookingError("Please confirm you're not a robot.");
        return;
      }
    }

    setBookingStatus("submitting");
    setBookingError(null);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          contact: data.get("contact"),
          service: data.get("service"),
          date: data.get("date"),
          time: data.get("time"),
          notes: data.get("notes"),
          captchaToken,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        // Someone may have just taken this slot — refresh so the picker
        // reflects reality instead of letting the user retry the same one.
        refreshSlots(bookingDate);
        throw new Error(body.error ?? "Something went wrong. Please call us instead.");
      }

      setBookingStatus("success");
      setLastBooking({
        service: String(data.get("service")),
        date: bookingDate,
        time: bookingTime,
      });
      form.reset();
      setBookingDate("");
      setBookingTime("");
      setSlots([]);
    } catch (err) {
      setBookingStatus("error");
      setBookingError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      if (RECAPTCHA_SITE_KEY) {
        window.grecaptcha?.reset(recaptchaWidgetId.current ?? undefined);
      }
    }
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      {RECAPTCHA_SITE_KEY && (
        <Script
          src="https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit"
          strategy="afterInteractive"
        />
      )}

      {/* Nav */}
      <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-ink/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-semibold text-lg tracking-tight">
            <Sparkles className="h-5 w-5 text-primary shrink-0" />
            {SHOP_NAME}
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink/70">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-ink transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={PHONE_TEL}
            className="hidden md:inline-flex items-center gap-2 bg-primary text-ink text-sm font-semibold px-4 py-2 rounded-lg shadow-sm shadow-black/20 hover:brightness-95 hover:shadow-md hover:shadow-black/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>

          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden p-2 -mr-2 rounded-full text-ink hover:bg-ink/10 active:bg-ink/20 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-ink/10 px-6 py-4 flex flex-col gap-4 text-sm font-medium text-ink/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href={PHONE_TEL} className="flex items-center gap-2 text-ink font-semibold">
              <Phone className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#FCF9F3,#EED6CF,#A9C6E3,#C9A34E)]" />
        {/*
          Optional: a brand image can go here as an absolutely-positioned
          layer (see CLAUDE.md history / README for the pattern used on past
          projects — a right-anchored image faded into the background via a
          CSS mask). Omitted here since a template has no real photo to use.
        */}

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-36 text-center">
          <p className="inline-block bg-white/70 text-ink font-semibold tracking-wide uppercase text-sm mb-4 px-4 py-1.5 rounded-full shadow-sm shadow-black/5">
            {HERO_EYEBROW}
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-ink mb-6">
            {TAGLINE}
          </h1>
          <p className="text-lg text-ink/80 max-w-xl mx-auto mb-10">
            {HERO_DESCRIPTION}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 bg-primary text-ink font-semibold px-6 py-3 rounded-lg shadow-sm shadow-black/20 hover:brightness-95 hover:shadow-md hover:shadow-black/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Book Now
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-primary text-ink font-semibold px-6 py-3 rounded-lg shadow-sm shadow-black/20 hover:brightness-95 hover:shadow-md hover:shadow-black/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-20 border-t border-ink/10">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold tracking-tight mb-3">Services & Pricing</h2>
          <p className="text-ink/80">Simple, transparent pricing. No surprises.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_CATEGORIES.map((group) => (
            <div key={group.category} className="bg-tertiary border-2 border-primary rounded-2xl p-6">
              <h3 className="font-semibold text-ink mb-3">{group.category}</h3>
              <ul className="divide-y divide-black/10">
                {group.items.map((item) => (
                  <li key={item.name} className="py-3">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm text-zinc-700">{item.name}</span>
                      <span className="font-semibold text-black whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    {item.note && (
                      <p className="text-xs text-zinc-600 mt-1">{item.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-6xl mx-auto px-6 py-20 border-t border-ink/10">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold tracking-tight mb-3">Gallery</h2>
          <p className="text-ink/80">A look at the work.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_ITEMS.map((item, i) =>
            item.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={item.alt}
                src={item.src}
                alt={item.alt}
                className="w-full h-full aspect-square rounded-2xl object-cover"
              />
            ) : (
              <div
                key={item.alt}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-3 ${
                  ["bg-primary", "bg-secondary", "bg-tertiary"][i % 3]
                }`}
              >
                <Sparkles className="h-8 w-8 text-ink/60" />
                <span className="text-sm font-medium text-ink">{item.alt}</span>
              </div>
            )
          )}
        </div>
      </section>

      {/* Reviews */}
      {REVIEWS.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-20 border-t border-ink/10">
          <div className="flex flex-col md:flex-row gap-8 justify-center text-center md:text-left">
            {REVIEWS.map((review) => (
              <div key={review.quote} className="flex-1 max-w-sm mx-auto md:mx-0">
                <div className="flex gap-1 mb-3 justify-center md:justify-start">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-ink/80 mb-2">&ldquo;{review.quote}&rdquo;</p>
                <p className="text-sm text-ink/60">{review.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Booking */}
      <section id="booking" className="max-w-6xl mx-auto px-6 py-20 border-t border-ink/10">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold tracking-tight mb-3">Book an Appointment</h2>
          <p className="text-ink/80">Pick a service and a time that works for you.</p>
        </div>
        <form onSubmit={handleBookingSubmit} className="max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="name"
            required
            placeholder="Your name"
            className="sm:col-span-2 bg-white text-ink placeholder:text-zinc-400 border border-zinc-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"
          />
          <input
            name="contact"
            required
            placeholder="Phone or email"
            className="sm:col-span-2 bg-white text-ink placeholder:text-zinc-400 border border-zinc-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"
          />
          <select
            name="service"
            required
            defaultValue=""
            className="sm:col-span-2 bg-white text-ink placeholder:text-zinc-400 border border-zinc-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_CATEGORIES.map((group) => (
              <optgroup key={group.category} label={group.category}>
                {group.items
                  .filter((item) => item.price !== "On request")
                  .map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <input
            type="date"
            name="date"
            required
            value={bookingDate}
            min={new Date().toISOString().slice(0, 10)}
            onChange={(e) => {
              setBookingDate(e.target.value);
              setBookingTime("");
            }}
            className="bg-white text-ink placeholder:text-zinc-400 border border-zinc-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"
          />
          <select
            name="time"
            required
            value={bookingTime}
            onChange={(e) => setBookingTime(e.target.value)}
            disabled={!bookingDate || slotsLoading}
            className="bg-white text-ink placeholder:text-zinc-400 border border-zinc-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary disabled:text-ink/40"
          >
            <option value="" disabled>
              {!bookingDate ? "Pick a date first" : slotsLoading ? "Loading times…" : "Select a time"}
            </option>
            {slots.map((slot) => (
              <option key={slot.time} value={slot.time} disabled={!slot.available}>
                {slot.time}
                {!slot.available ? " (Booked)" : ""}
              </option>
            ))}
          </select>
          <textarea
            name="notes"
            placeholder="Anything else we should know? (optional)"
            rows={3}
            className="sm:col-span-2 bg-white text-ink placeholder:text-zinc-400 border border-zinc-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"
          />

          {RECAPTCHA_SITE_KEY && (
            <div id="recaptcha-container" className="sm:col-span-2 flex justify-center" />
          )}

          <button
            type="submit"
            disabled={bookingStatus === "submitting"}
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 bg-primary text-ink font-semibold px-6 py-3 rounded-lg shadow-sm shadow-black/20 hover:brightness-95 hover:shadow-md hover:shadow-black/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none"
          >
            {bookingStatus === "submitting" ? "Sending…" : "Request Booking"}
          </button>

          {bookingStatus === "success" && lastBooking && (
            <div className="sm:col-span-2 text-center space-y-3">
              <p className="text-sm text-emerald-600">
                Thanks! We&apos;ve received your request and will confirm shortly.
              </p>
              <a
                href={addToGoogleCalendarUrl(lastBooking.service, lastBooking.date, lastBooking.time)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary text-ink text-sm font-semibold px-4 py-2 rounded-lg hover:brightness-95 transition-all duration-200"
              >
                + Add to Google Calendar
              </a>
            </div>
          )}
          {bookingStatus === "error" && (
            <p className="sm:col-span-2 text-sm text-red-600">{bookingError}</p>
          )}

          <p className="sm:col-span-2 text-xs text-ink/60 text-center">
            {BOOKING_DEPOSIT_NOTE}
          </p>
        </form>
      </section>

      {/* Hours & Location */}
      <section id="hours" className="max-w-6xl mx-auto px-6 py-20 border-t border-ink/10">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight mb-6 flex items-center gap-3">
              <Clock className="h-6 w-6 text-primary" />
              Opening Hours
            </h2>
            <ul className="divide-y divide-ink/10">
              {HOURS.map((h) => (
                <li key={h.day} className="flex justify-between py-3 text-sm">
                  <span className="text-ink/80">{h.day}</span>
                  <span className="font-medium text-ink">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact">
            <h2 className="text-3xl font-semibold tracking-tight mb-6 flex items-center gap-3">
              <MapPin className="h-6 w-6 text-primary" />
              Find Us
            </h2>
            {/* Optional: a storefront photo can go here, same pattern as the map below (rounded-2xl, aspect-video, object-cover) */}
            <div className="rounded-2xl overflow-hidden border border-ink/15 mb-4 aspect-video">
              <iframe
                title="Shop location map"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
              />
            </div>
            <p className="text-ink/80 mb-4">{ADDRESS}</p>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 bg-primary text-ink font-semibold px-6 py-3 rounded-lg shadow-sm shadow-black/20 hover:brightness-95 hover:shadow-md hover:shadow-black/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <Phone className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink/10">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ink/60">
          <div className="flex items-center gap-2 font-medium text-ink">
            <Sparkles className="h-4 w-4 text-primary shrink-0" />
            {SHOP_NAME}
          </div>
          <p>&copy; {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
