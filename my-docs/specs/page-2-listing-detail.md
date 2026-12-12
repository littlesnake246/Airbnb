# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
HOW TO USE THIS FILE
1. Put this file in my-docs/inbox/.
2. Write your answers after the colons ( : ) and on the empty lines. One thing per line.
3. Not sure? Leave it empty. The AI will ask you.
4. In the Qwen chat, ask: "Organize my documents into specs."

ANOTHER WAY: ONE FILE PER PAGE
You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.
- Write only the pages that are ready. Delete the empty blocks of the other pages
  (empty lines become questions, and the website waits until no questions are left).
  If the AI asks about other pages, choose "Leave it out for now".
- When the Figma of the next page is ready, copy this file, fill in only that page,
  put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."
  The AI reads only the new or changed files.
- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.
- Use a new page name and address. Don't use one you already used.

The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.
The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).
Don't write real names, phone numbers or passwords. Your site can become public.
-->

## 1. What pages are you building?

<!--
Make 3–4 pages. Change "Page 1" to the page name. Need a 4th page? Copy the 4 lines of a page.

EXAMPLE
- Home
  - Address: /
  - Tab title: Weekend Stays
  - For: showing stays you can book this weekend
- Stay details
  - Address: /stay
  - Tab title: Stay details · Weekend Stays
  - For: showing one stay with its price and rating
-->

- Listing Detail:
  - Address: /listing
  - Tab title: Listing Detail
  - For: showing one stay with its photos, details, bedrooms and price

## 2. Do you have a Figma link for each page?

<!--
Paste the link to the WHOLE PAGE FRAME, not to one part.
In Figma: select the page frame → right-click → Copy/Paste as → Copy link to selection.
No link for a page? Write: none

EXAMPLE
- Home: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- Stay details: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- About: none
-->

- Listing Detail: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=312-2523&t=Z0Kh4A8GAVI6npuI-4

## 3. What sections does each page have?

<!--
Write the sections from top to bottom. Put the EXACT WORDS you want on the page in quotes.

EXAMPLE
Home
1. Header: logo text "Weekend Stays", links "Home" and "About"
2. Hero: big title "Find a quiet weekend", small text "Small stays, two hours from the city.", a search box, a "Dates" button
3. Stay list: 4 stay cards (picture, place, dates, price, rating, heart)
4. Footer: "© 2026 Weekend Stays"
-->

**Listing Detail**

1. Header: logo picture on the left. In the middle a search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: link "Become a Host", a globe icon button, a menu button with a profile picture
2. Title row: On the left: title: Kalani's guesthouse TAHAA. Under it, a summary: title "Entire home in Gangneung-si, South Korea", small text "4 guests · 2 bedrooms · 2 beds · 2 bathrooms". On the right: Guest favourite box: "Guest favourite" between two leaf pictures, text "One of the most loved homes on Airbnb, according to guests", rating "4.98" with 5 stars, "487" "Reviews"
3. Photos: 1 big picture on the left and 4 small pictures in 2 rows of 2 on the right, button "사진 모두 보기" on the last picture. Beneath the photos, on the right: button "공유하기" with a share icon, button "저장" with a heart icon
4. Translation notice: grey box "Some info has been automatically translated." with the link "Show original"
5. Highlights: 5 rows, each with a small picture, a title and one line of text, then a small line "Learn more about summaries" with an info icon
6. About this place: the first lines of the stay text, then button "Show more"
7. Where you'll sleep: title "Where you'll sleep", 2 bedroom cards (picture, name, bed)
8. Reservation card (on the right, next to sections 4 to 7): old price "500" crossed out, price "440" "night", rating "4.99", "337 reviews", boxes "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest", button "Reserve", small text "You won't be charged yet", 4 price lines, "Total before taxes" "$2,400". Under the card: link "리스팅 신고하기" with a flag icon
9. Inspiration: the same as on the Home page
10. Footer: the same as on the Home page

**Things the pages show** (stays, menu items, products…)

<!--
Write each item on one line. The AI uses only these and never makes up items.
Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

EXAMPLE
- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
-->

Highlights (title · text · picture):

- Top 10% of homes · This home is highly ranked based on ratings, reviews and reliability. · picture none
- Near Anmok Beach · Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing. · picture none
- Roomy home with a full kitchen · A roomy private home with a full kitchen gives your group space to cook and settle in. · picture none
- Guests praise the cleanliness · Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home. · picture none
- Hosted by (host name) · Superhost · 6 years hosting · picture none

About this place (the lines the Figma shows before "Show more"):

- This is' stay 2572 ', located on the way to Anmok Coffee Street.
- We will try to provide a complete 'rest' for our guests.
- Stay 2572 provides a 40-pyeong space used by the host as a private house.
- (This is for 4 people)

Bedrooms:

- Bedroom 1 · 1 queen bed · picture none
- Bedroom 2 · 1 queen bed · picture none

Price lines in the reservation card:

- 500 x 5 nights · $2,500
- Long stay discount · -$300
- Cleaning fee · $200
- Service fee · $0

Photos:

- 5 photos of the stay · picture none

## 4. What does each section do?

<!--
For each thing people can click or type in, write what happens: "section, thing: what it does".
"Nothing, just shows it" is a fine answer. Going to another page is a LINK, not a button.
A demo action only shows a message. Nothing is really booked or sent.

EXAMPLE
Home
- Header, "About" link: goes to /about
- Hero, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."
- Hero, "Dates" button: (left empty on purpose → the AI asks about it)
- Stay list, a stay card: goes to /stay
- Stay list, heart: turns full or empty when clicked. Not saved after the page reloads.
Stay details
- Book, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
-->

**Listing Detail**

- Header, logo: goes to /
- Header, search pill: nothing, just shows it
- Header, "Become a Host" link, globe button, menu button: nothing, just shows them
- Title row, "공유하기" button: nothing, just shows it
- Title row, "저장" button: the heart turns full or empty when clicked. Not saved after the page reloads.
- Photos, a picture: nothing, just shows it
- Photos, "사진 모두 보기" button: nothing, just shows it
- Guest favourite box: nothing, just shows it
- Highlights, a row: nothing, just shows it
- Highlights, "Learn more about summaries": nothing, just shows it
- Translation notice, "Show original" link: nothing, just shows it
- About this place, "Show more" button: nothing, just shows it
- Where you'll sleep, a bedroom card: nothing, just shows it
- Reservation card, "CHECK-IN", "CHECKOUT" and "GUESTS" boxes: nothing, just shows them
- Reservation card, "Reserve" link: goes to /booking
- Reservation card, price lines: nothing, just shows them
- Reservation card, "리스팅 신고하기" link: nothing, just shows it
- Inspiration and Footer: the same as on the Home page

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

<!--
Write only the rules you care about. Leave the rest empty: the AI follows your Figma design.
The kit uses spaces in multiples of 4px (like 24px, 64px, 80px). If a value doesn't fit, the AI asks you first.

EXAMPLE
- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone
-->

- Left and right page margin: 80px for the Header, the Title row and the Photos. 160px for sections 4 to 10. 48px in Inspiration and Footer.
- Space between sections: 40px between the Header and the Title row, 80px between the Photos and the Summary. In the left column the sections are split by a thin line with 32px or 48px above and below it.
- Space between cards (gap): 9px between photos, 16px between bedroom cards, 24px between highlight rows
- Widest content: 1280px for the Photos, 1120px for sections 4 to 10 (left column 653px, reservation card 373px)
- Cards in one row: 2 bedroom cards. Photos: 1 big picture and 4 small pictures in 2 rows of 2.
- Other rules:
  - The Photos block is 567px tall
  - The reservation card is 373px wide and 532px tall, with 12px corners and a soft shadow
  - Corners: 12px on boxes and the "Show more" button, 8px on bedroom pictures, the "Reserve" button and the grey notice box
  - There are 250px of empty space between the last section and Inspiration
  - This page is designed for a computer only (1440px)

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
