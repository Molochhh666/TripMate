# TripMate — Your Personal Travel Companion

A mobile-first Progressive Web App for planning trips, generating AI-assisted itineraries, discovering accommodation listings, saving travel plans and tracking trip-wise expenses.

## Live app

GitHub Pages: https://molochhh666.github.io/TripMate/

The app is served from the repository root when GitHub Pages deployment is enabled for the `main` branch.

## Features

- Destination and trip planning for India.
- AI-assisted day-wise itinerary generation using the user's own Google Gemini API key.
- API-key verification and optional device-local key storage.
- Hotel discovery using public OpenStreetMap / Overpass data.
- Cheapest, budget-friendly and luxury listing categories when matching public map data exists.
- Selected hotel details saved with the trip.
- Trip-wise estimated and actual expenses, plus extra expense entries.
- Saved trips and travel checklists.
- LocalStorage persistence.
- Installable PWA with service-worker caching.
- Destination and sightseeing photography lookup through Wikimedia Commons.
- Hotel photos only when a matching listing or public archive image is available; otherwise an explicit no-photo fallback is shown.

## Data and privacy notes

- Trips and expense data are stored locally in the browser under the existing `tripmate-data` LocalStorage key.
- If the user chooses “Save for this device”, their Gemini API key is stored locally under `tripmate-gemini-key`. Do not enable this on a shared device.
- The static app does not provide server-side secret storage.
- Public hotel listings are not live booking inventory. Prices, room availability, ratings and opening hours may be absent or unverified.
- Wikimedia Commons photography is fetched on demand. A matching image may not exist for every destination, attraction or hotel.
- The service worker caches the app shell and Wikimedia-hosted images after they have been requested; first-time image lookup requires an internet connection.

## Publish with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for the Pages deployment to complete.

## Technical files

- `index.html` — app UI, client-side logic and data integrations.
- `manifest.webmanifest` — PWA metadata and app icon declaration.
- `sw.js` — app-shell and image caching.
- `icon.svg` — TripMate location-and-route app mark.

## Testing status

Static JavaScript syntax, manifest JSON parsing, feature-preservation checks and service-worker cache-version checks are performed during changes. Browser/device interaction, external API availability, image matching, Gemini requests and offline installation must be tested in a real browser before claiming full end-to-end verification.
