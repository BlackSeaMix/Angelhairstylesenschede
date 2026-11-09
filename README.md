# Shop landing page template

A single-page Next.js landing page for pitching small local businesses (barbershop, salon, etc.) a simple website, plus a basic booking form. No database, no auth — just a fast, deployable site with one serverless function for bookings.

## Editing content for a shop

Everything shop-specific (name, tagline, phone, address, services/prices, gallery images, hours, reviews) lives in `app/content.ts`. Edit that one file.

The color palette is defined as custom Tailwind tokens in `tailwind.config.ts` (`ink`, `cream`, `brandYellow`, `primary` — currently a dark theme) and used via class names directly in `app/page.tsx`. To re-theme, change the hex values in `tailwind.config.ts`; the class names (`bg-ink`, `text-cream`, etc.) stay the same.

### Gallery images

Drop image files into `public/gallery/` and set the matching `src` (e.g. `"/gallery/lashes-1.jpg"`) on the corresponding entry in `GALLERY_ITEMS` in `app/content.ts`. Entries with `src: null` render as a placeholder tile instead.

## Booking form

The "Book Now" section posts to `app/api/book/route.ts`, which creates an event directly on the shop's Google Calendar (via a service account, so no interactive login is needed). Copy `.env.example` to `.env.local` and fill in:

- `GOOGLE_SERVICE_ACCOUNT_EMAIL` / `GOOGLE_PRIVATE_KEY` — from a Google Cloud service account JSON key
- `GOOGLE_CALENDAR_ID` — the calendar to write events to (the shop's Google account email for their primary calendar, or a specific calendar's ID from its settings page)

Without these set, the form still works but bookings are only logged server-side (no calendar event created), and the visitor sees a "call us instead" message.

### One-time Google Calendar setup

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project (or reuse one) and enable the **Google Calendar API**.
2. Create a **Service Account** (IAM & Admin → Service Accounts), then create a JSON key for it and download it.
3. From that JSON file: `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `private_key` → `GOOGLE_PRIVATE_KEY` (keep the `\n` line breaks as-is, the app un-escapes them).
4. On the Google account whose calendar should receive bookings, open Google Calendar → Settings → pick the calendar → **Share with specific people** → add the service account's email with **"Make changes to events"** permission.
5. `GOOGLE_CALENDAR_ID` is that calendar's address, found under Settings → "Integrate calendar" (for a primary calendar, it's just the Google account's email address).

### Verifying it works

```bash
npm run test:calendar
```

Submits a real test booking to `/api/book`, confirms the event actually landed on the calendar via the Calendar API, then deletes it again. Needs `.env.local` set up per above — targets `http://localhost:3000` by default (run `npm run dev` in another terminal first), or point it elsewhere with `TEST_URL=https://your-deployment.vercel.app npm run test:calendar`.

This is an integration test, not a unit test — it makes real network calls and needs real credentials, so it's not wired into any CI. Run it manually after setup, after rotating the service account key, or whenever you want to confirm the calendar integration specifically still works.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

```bash
npm run deploy
```

Builds locally, deploys to Vercel production, and checks the live URL returns 200.

## Starting a new shop from this template

1. Click **"Use this template" → "Create a new repository"** on GitHub (this repo is a template repo) — gives you a fresh repo with clean history, no need to manually copy/strip anything.
2. Clone the new repo and edit `app/content.ts` with the real shop's details.
3. `npm install`
4. Set up a new Vercel project for it (`npx vercel link`) and configure the Google Calendar env vars (see "Booking form" above).
5. `npm run deploy`
