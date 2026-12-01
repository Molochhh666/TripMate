# TripMate — Your Personal Travel Companion

<p align="center">
  <img src="./tripmate-logo.svg" alt="TripMate — Your Personal Travel Companion" width="520">
</p>

<p align="center">
  <strong>A mobile-first travel planner for discovering India, building AI-assisted itineraries and keeping every trip expense organized.</strong>
</p>

<p align="center">
  <a href="https://molochhh666.github.io/TripMate/">Open TripMate</a> ·
  <a href="https://github.com/Molochhh666/TripMate">Source repository</a>
</p>

## What TripMate does

TripMate is a static, installable Progressive Web App (PWA). It runs in a modern browser and keeps trip records on the device.

### Plan a trip with AI
- Generate a day-by-day itinerary with the user's own Google Gemini API key.
- Set the trip name, destination, departure city, dates, duration, travellers, budget, accommodation and food preferences, transport style and interests.
- Suggested destinations on Explore prefill the destination field when selected.
- Review the generated schedule and estimated expense line items before travelling.

### Discover destinations
- Explore suggested Indian destinations: Manali, Jaipur, Goa, Udaipur, Rishikesh, Munnar, Leh and Varanasi.
- Destination cards use destination-specific image URLs.
- Open a suggested destination to start a trip with that destination already selected.

### Stays and itinerary
- Discover accommodation listings using public OpenStreetMap, Nominatim and Overpass data where available.
- Browse stay categories and save a selected stay with the trip.
- Build and review day-wise activities and a timetable including meals, rest and travel time.
- Public map listings are discovery data, not confirmed hotel inventory or bookings.

### Trip finances and saved journeys
- Save multiple trips and reopen them later.
- Track estimated expenses, actual spending and extra expenses by trip.
- Keep a trip checklist and review the trip's budget against recorded spending.
- Trip data persists locally in the browser.

## App branding

- Primary palette: deep navy with ice-blue and cyan accents.
- Main brand asset: `tripmate-logo.svg`.
- App/PWA icon: `icon.svg`.
- PWA metadata and install details: `manifest.webmanifest`.

## Privacy and data storage

- Trip information and expense entries are stored in browser LocalStorage under the existing `tripmate-data` key.
- If the user chooses to save their Gemini key on the device, it is stored under `tripmate-gemini-key`. Avoid saving keys on shared devices.
- The app is a static client-side project; it does not provide server-side secret storage. A person with access to the browser/device may be able to inspect a locally saved key.
- Gemini requests are sent directly from the browser to Google's Gemini API using the user's key.
- Hotel discovery uses public map data. Listing completeness, prices, availability, ratings and opening hours are not guaranteed.
- Destination photos are loaded from their configured external image sources and therefore require an internet connection on first load.

## Run locally

Because this is a static web app, serve the repository root with any local HTTP server. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Opening the HTML directly as a `file://` URL may prevent PWA service-worker features from working.

## Publish with GitHub Pages

1. Open **Settings → Pages** in the repository.
2. Select **Deploy from a branch**.
3. Choose `main` and the `/(root)` folder.
4. Save and wait for the GitHub Pages deployment to finish.

Live app: https://molochhh666.github.io/TripMate/

## Repository files

| File | Purpose |
|---|---|
| `index.html` | Single-page app UI, client-side logic, Gemini integration, destination cards, trip planning, stays and expense tracking |
| `tripmate-logo.svg` | Full TripMate wordmark and travel emblem |
| `icon.svg` | Compact app icon used by the PWA |
| `manifest.webmanifest` | Installable app name, theme, display and icon metadata |
| `sw.js` | Service-worker app-shell caching and supported image caching |

## Verification notes

JavaScript syntax and manifest JSON can be checked statically. This repository documentation does not claim that Gemini requests, external photo hosts, hotel-data providers, installation, offline behavior or every mobile-browser interaction have been end-to-end tested. Verify those flows in a real browser and device before relying on them for a trip.

---

**TripMate** · Your Personal Travel Companion
