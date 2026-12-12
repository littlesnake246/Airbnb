# Spec: Airbnb

## User stories

### Story 1 — Browse stays and see details (Priority: P1)

As a traveler, I want to browse stays and see their details so that I can pick one for my weekend.

Why P1: This is the core experience — finding and evaluating a stay.

Acceptance scenarios:

1. Given I am on the Home page, When I look at the stay list, Then I see stay cards with a picture, place, price and rating.
2. Given I see a stay card, When I click it, Then nothing happens for now (link to listing page will be added later).

## Edge cases

- No search match: shows "No stays found."

## Functional requirements

- FR-001: The site MUST show a list of stays on the Home page with picture, place, price per night and rating.
- FR-002: Users MAY click a stay card to go to its listing detail page (deferred — will be added later).
- FR-003: The site MUST filter stays by location text when the user types in the search box.
- FR-004: The listing detail page MUST show the stay's title, price per night, rating, description and photo.
- FR-005: The "Reserve" button MUST show "Thanks! This is a demo — no booking was made." (no real booking).

## Key entities

- Stay: place, dates, price per night, rating, picture

## Success criteria

- SC-001: I can see stays on Home and click one to see its details.

## Clarifications

### Session 2026-12-04

- Q: What is the name of your project? → A: Airbnb (chosen in chat)
- Q: What is your project in one sentence? → A: A site to browse and book stays (chosen in chat)
- Q: Who is the main user? → A: Travelers looking for stays (chosen in chat)
- Q: What do they want to do? → A: Find and book a weekend stay (chosen in chat)
- Q: What are 3–5 rules your project follows? → A: Search is fast and simple (chosen in chat)
- Q: What three mood words describe the look? → A: Clean, warm, inviting (chosen in chat)
- Q: What are you NOT doing? → A: No real payments or booking (demo only) (chosen in chat)
- Q: What is your Figma file link? → A: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=312-305&t=Z0Kh4A8GAVI6npuI-1 (chosen in chat)
- Q: What is the main user story? → A: Browse stays and see details (chosen in chat)
- Q: Page 1 route and tab title? → A: / with tab title 'Home · Airbnb' (chosen in chat)
- Q: Page 2 route and tab title? → A: /listing with tab title 'Listing · Airbnb' (chosen in chat)
- Q: What sections does the Home page have? → A: Follow the Figma design exactly (chosen in chat)
- Q: What sections does the Listing detail page have? → A: Follow the Figma design exactly (chosen in chat)
- Q: Part review status? → A: Review parts first before building (chosen in chat)
- Q: Copy source? → A: Use Figma text where it exists (chosen in chat)

### Session 2026-12-10

- Q: What does the "Become a host" link do? → A: Nothing, just show it (chosen in chat)
