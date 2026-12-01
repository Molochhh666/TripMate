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
- Budget and luxury hotel discovery links using Google Maps search for the selected destination
- User selects the actual hotel name and may enter the displayed nightly room rate
- Selected hotel is saved to the trip with check-in/check-out dates and added as a daily lunch/rest break in the itinerary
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

Trip generation uses curated destination suggestions and transparent rule-based cost allowances. It is **not generative AI**. For destinations outside the curated list, it creates generic suggestions that users must verify. Cost allowances are estimates, not live quotes. Hotel discovery opens Google Maps searches; TripMate does not independently rank the cheapest two properties, verify hotel identities, room availability, live prices, transport fares, attraction opening hours, ticket prices, weather or bookings. The traveller must compare listings and enter the hotel they select. A user-entered nightly rate updates the estimate but is not independently verified. Use Google Maps and official sources to verify details before travel.

Trip and expense data is saved in browser local storage. It does not sync across devices and may be lost if browser site data is cleared. Back up important information before clearing browser data.
