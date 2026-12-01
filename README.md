# TripMate 2.0 — Free Smart Travel Planner

A mobile-first static Progressive Web App for planning trips, editing day-by-day itineraries, keeping a travel checklist and tracking expenses in INR.

## Open the web app

**GitHub Pages URL:** https://molochhh666.github.io/TripMate/

The link works after GitHub Pages is enabled and the deployment succeeds.

## Enable GitHub Pages

Open [Repository Pages settings](https://github.com/Molochhh666/TripMate/settings/pages). Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/(root)`, then Save. Wait for deployment to finish.

## TripMate 2.0 features

- Free rule-based smart itinerary generation; no paid AI API or API key
- Destination guides for Manali, Jaipur, Goa, Udaipur, Rishikesh, Munnar, Leh and Varanasi
- In-app hotel discovery by Cheapest, Budget Friendly and Luxury categories, showing up to two OpenStreetMap listings per category
- Hotel selection is saved directly to the trip details; booking can be completed separately by the traveller
- Selected hotel is inserted into daily lunch/rest scheduling, with arrival and final-day checkout handling
- Detailed AM/PM daily plan with wake-up, breakfast, sightseeing, lunch, rest, evening activity, dinner and sleep
- Budget, standard, premium and luxury accommodation allowance selections
- Street-food, budget, standard and luxury dining allowance selections
- Public transport, mixed transport and private cab cost assumptions
- Estimated accommodation, food, local transport, activities and 10% contingency breakdown
- Rejects budgets below ₹2,500 per traveller (₹5,000 for two)
- Rejects a plan when the modelled estimate exceeds the user's budget
- Editable day-wise itinerary, map search links and travel checklist
- Expense tracking in INR
- Installable PWA and offline app shell

## Important limitations

Trip generation uses curated destination suggestions and transparent rule-based cost allowances. It is **not generative AI**. For destinations outside the curated list, it creates generic suggestions that users must verify. Cost allowances are estimates, not live quotes. Hotel listings are retrieved from public OpenStreetMap data using Nominatim and Overpass. Coverage varies by destination and community mapping completeness. Listings generally do not contain room prices, current availability or reliable star ratings. The Cheapest category ranks lower-cost property types first, not verified nightly rates; Budget Friendly filters out higher star-rated properties when tags exist; Luxury only shows listings tagged with 4+ stars. These categories are indicative, not a verified market ranking. The user selects a listed hotel and booking is completed separately. The itinerary uses a structured AM/PM timetable with travel buffers, but exact travel times, traffic, opening hours and restaurant availability must be checked before travel. Use Google Maps and official sources to verify details before travel.

Trip and expense data is saved in browser local storage. It does not sync across devices and may be lost if browser site data is cleared. Back up important information before clearing browser data.
