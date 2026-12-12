# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=312-305&t=Z0Kh4A8GAVI6npuI-1
- Mood words: Clean, warm, inviting

### Token intent

- Main action: Highlight the primary action (Reserve button) so users know where to book.
- Text: Keep body text readable and headings clear against the background.
- Notes from the documents: Colors and fonts come from your Figma file.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Header bar with logo | Story 1 |
| Link | Header nav links ("Home", "Listing") | Story 1 |
| Search | Hero search box to filter stays | FR-003 |
| Button | Hero search button, "Reserve" button | FR-005 |
| Card | Stay cards on Home, photo and info on listing detail | Story 1, FR-001, FR-004 |
| Text | Footer copyright, listing info text | FR-004 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home · Airbnb | Browsing stays and searching | Story 1 |
| Listing detail | /listing | Listing · Airbnb | Showing one stay with its details | Story 1 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Navigation, Link | Logo on the right. Title "Start Your Trip with Airbnb" in the middle. Globe icon and profile menu button in top right |
| Search bar | Search, Button | Fields: "Where", "Check-in", "Check-out", "Who". Round search button |
| Your reservations | Card | 4 cards in a row. Each card: "Your reservation", "CANCELED", stay name, reservation code. Row scrolls sideways |
| Stay in Seoul | Chip, Tabs, Card | Title "Stay in Seoul". Category chips: "Hotels", "Motel", "Guesthouse", "Resort". "Hotels" is selected. Service tabs: "All", "Homes", "Hotels", "Experiences", "Services". "All" is selected. 12 stay cards (picture, place, dates, price per night, rating, heart) |
| Inspiration | Tabs, Link | Title "Inspiration for future getaways". Tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments". City links with rental type |
| Footer | Text | Sections: "Support", "Hosting", "Airbnb". "© 2026 Airbnb, Inc." · "Privacy" · "Terms" · "Your Privacy Choices". Language "English (US)", Currency "₩ KRW". Social icons |

#### Listing detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Navigation, Link | Logo "airbnb", links "Anywhere", "Any week", "Add guests", "Become a host", search icon, profile icon |
| Title | Text | "Kalani's guesthouse TAHAA" / "Entire home in Gangneung-si, South Korea" / "4 guests · 2 bedrooms · 2 beds · 2 bathrooms" |
| Photo gallery | Card, Button | 5-image grid (1 large + 4 small). Button "사진 모두 보기" (Show all photos) |
| Actions | Button, IconButton | "공유하기" (Share), "저장" (Save) |
| Guest favourite | Badge, Text | "Guest favourite" badge. "One of the most loved homes on Airbnb, according to guests." Rating "4.98", "487 Reviews" |
| Info | Text, Card | "Top 10% of homes" / "Near Anmok Beach" / "Roomy home with a full kitchen" / "Guests praise the cleanliness" / "Hosted by 준구 · Superhost · 6 years hosting" |
| Description | Text, Link | Description text. "Show more" link |
| Where you'll sleep | Card, Text | "Where you'll sleep". Bedroom cards: "Bedroom 1 / 1 queen bed", "Bedroom 2 / 1 queen bed" |
| Book | Card, Button | Price card: "$100 $460/night", date fields, "Reserve" button. Price breakdown: "$60 × 2 nights $1,200", "Airbnb service fee –$300", "Cleaning fee $300", "Service fee $0", "Total before taxes $2,400". "You won't be charged yet" |
| Inspiration | Tabs, Link | Title "Inspiration for future getaways". Same tabs and city links as Home |
| Footer | Text | Same as Home footer |

### Data and actions

Stays shown on Home (12 cards, all "Groveland, California / Yosemite National Park / Oct 23–28 / $289/night / rating 4.91 / heart"):
- 12 identical stay cards in 3 rows of 4

Reservations shown on Home (4 cards, all the same):
- "Your reservation" / "CANCELED" / tiny house, tiny farm / Reservation code: XMPQKAPZ6D

Inspiration city links (Popular tab):
- Washington / Apartment rentals, West Palm Beach / Cottage rentals, Savannah / Villa rentals, Manhattan / Vacation rentals, Kansas City / Apartment rentals, Destin / House rentals, Amsterdam / Cabin rentals, St. Petersburg / Vacation rentals, Las Vegas / House rentals, Cartagena / Villa rentals, Milan / Condo rentals, Pocono Mountains / Monthly Rentals, Sacramento / Apartment rentals, Jersey City / House rentals, Broken Bow / Cottage rentals, Osaka / House rentals, Sarasota / House rentals, Show more

Actions:
- Home, logo: goes to /
- Home, service tabs: clicking a tab selects it. Nothing else changes
- Home, search: filter stays by place typed in "Where". If no match, show "No stays found."
- Home, "Check-in", "Check-out", "Who": nothing, just show them
- Home, reservation cards: row scrolls sideways. Clicking a card does nothing
- Home, chips: clicking a chip selects it. Cards don't change
- Home, heart on stay card: toggles full/empty. Not saved after reload
- Home, stay card click: nothing for now (will link to listing page later)
- Home, inspiration tabs: clicking a tab selects it. List stays the same
- Home, everything else (header buttons, place links, "Show more", footer links): nothing, just show them
- Home, "Become a host" link: nothing, just show it
- Listing detail, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
- Listing detail, "사진 모두 보기": shows all photos (demo)
- Listing detail, "공유하기" (Share): demo action
- Listing detail, "저장" (Save): demo action
- Listing detail, "Show more" (description): expands description text
- Listing detail, "Show original": shows original text (demo)
- Nav, "Anywhere" / "Any week" / "Add guests": search filters (demo)
