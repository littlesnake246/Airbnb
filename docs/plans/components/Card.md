---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=238-2547
facts_complete: true
open_questions: 0
---

# Card Component Plan — Airbnb UI Kit (Revision 2)

## 1. Request and rules

- Request: Implement Card component with Default Card and Reservation Card variants from Figma nodes 238-2547 and 238-2548
- Figma file: Airbnb UI Kit (Community), nodes 238:2547 and 238:2548
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles, SF Pro font)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Two variants: Default Card (image listing) and Reservation Card (pricing breakdown) | Single component with `variant` prop switching between layouts | Confirmed |
| Clickable | User confirmed | Entire card clickable, navigates to listing | Confirmed: navigates to listing |
| Default Card | 303×387, image + heart + location + dates + price + rating | Property listing card with image carousel placeholder | Confirmed |
| Reservation Card | 373×532, pricing table + gradient Reserve button | Booking summary with date inputs and price breakdown | Confirmed |
| Gradient button | Uses var(--gradient-card-1) | Reserve button with gradient background, drawn inside Card | Confirmed: drawn inside Card |

## 3. Existing component and change scope

- Existing: `src/components/Card/Card.tsx` (generic card with sub-components)
- Changes needed:
  - Replace generic sub-components with two specific variants
  - Add `variant` prop: "default" | "reservation"
  - Default Card: image area, heart icon, location/dates, price, rating
  - Reservation Card: price display, date inputs, pricing table, gradient Reserve button
  - Use Figma SVG assets for icons (heart, star, lines, etc.)
- Files to modify:
  - `src/components/Card/Card.tsx`
  - `src/components/Card/Card.css`
  - `src/components/Card/Card.stories.tsx`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| gradient (I238:2547;238:2418) | unknown | none confirmed | Reservation Card | none — drawn inside Card using var(--gradient-card-1) | confirmed |

- Confirmed: The gradient overlay is a styled div inside Card, not a separate component.
- Icons (star, heart, ellipses, lines) are drawn inside Card from Figma SVG assets.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 238:2547 Default Card | facts file | default | 303×387 image card | base state | imgHeart, imgStar1, imgGroup1 | variant="default" | confirmed |
| 238:2547 Reservation Card | facts file | default | 373×532 pricing card | taller, different layout | imgLine16, imgStar1, imgEllipse16, imgRectangle2, imgLine17 | variant="reservation" | confirmed |
| 238:2548 | facts file | default | 477×509 wide card | wider layout | TBD | variant="wide" | confirmed |

- Focus ring: 2px solid primary color around entire card
- No hover/pressed states in Figma (out of scope)

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Card border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Reservation Card only |
| Card background | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | |
| Primary text | #222222 | shade-02 | text | var(--color-text) | ✓ | |
| Secondary text | #5E5E5E | neutral-08 | (primitive) | var(--color-neutral-08) | ✓ | No semantic token |
| Tertiary text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | |
| Discount text | #008A05 | discounts | success | var(--color-success) | ✓ | |
| Button text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | |
| Image placeholder | #B0B0B0 | neutral-06 | (primitive) | var(--color-neutral-06) | ✓ | User approved |
| Gradient button | — | — | — | var(--gradient-card-1) | ✓ | Background image |

## 7. Icons and assets

| Asset / Figma node | Source path | Size/color | Appears in | Confirmed |
|---|---|---|---|---|
| imgHeart | http://localhost:3845/assets/f68c3df52dc504b479625514aee4ee6773879446.svg | 24×24, white | Default Card | ✓ |
| imgStar1 | http://localhost:3845/assets/962426c60ef26d3a0050f76ef60ea8600ce77668.svg | 16×16, #222 | Both | ✓ |
| imgGroup1 (ellipses) | http://localhost:3845/assets/bee15707a33baeb59ed668c3828c0fbd19361b39.svg | 49×6 | Default Card | ✓ |
| imgLine16 (strikethrough) | http://localhost:3845/assets/75493c863c97e48efd17086c5a518a40d8233066.svg | 57×2 | Reservation Card | ✓ |
| imgEllipse16 (dot) | http://localhost:3845/assets/4a6bfa6b84af14643393f1da04b632b4ecc87c9a.svg | 2×2 | Reservation Card | ✓ |
| imgRectangle2 | http://localhost:3845/assets/34c6ec9b9c7d1bbe644d4ff12980189c84117317.svg | 325×56 | Reservation Card | ✓ |
| imgLine17 (divider) | http://localhost:3845/assets/25cd2d4f43ccb3858c58164572716bc126de9279.svg | 325×1 | Reservation Card | ✓ |

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard | User decision |
|---|---|---|---|---|---|
| variant | Figma variants | "default" \| "reservation" \| "wide" | Switches card layout | — | Confirmed |
| onClick | User confirmed clickable | () => void | Navigates to listing | Enter/Space | Confirmed |
| onReserveClick | Reservation button | () => void | Triggers reservation (reservation variant) | Enter/Space | Confirmed |
| className | Standard | string | Additional classes | — | Confirmed |
| children | — | ReactNode | Not used (content is internal) | — | Confirmed |

## 9. Q&A and user decisions

| Q# | Item | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name | Card / ListingCard / PropertyCard | Card | resolved |
| Q-02 | Gradient part | Draw inside / Ask later | Draw inside Card | resolved |
| Q-03 | Card click | Navigates / No click / Only button | Navigates to listing | resolved |
| Q-04 | Image bg token | --color-neutral-06 / New token | --color-neutral-06 | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default Card appearance | 303×387, image + heart + location + price | Computed style / screenshot | pnpm ai:check Card |
| Reservation Card appearance | 373×532, pricing table + gradient button | Computed style / screenshot | pnpm ai:verify Card |
| Color tokens | All colors use semantic tokens | CSS inspection | Pending |
| Gradient button | Uses var(--gradient-card-1) | CSS inspection | Pending |
| Icons render | SVG paths match Figma | DOM / screenshot | Pending |
| Click behavior | onClick fires | Storybook play | Pending |
| Focus ring | 2px primary ring | Tab key | Pending |
| Type check | No TS errors | tsc | pnpm typecheck |
| Guard checks | All guards pass | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Two variants: Default Card (image listing) and Reservation Card (pricing breakdown)
- Uses Figma SVG assets for icons
- Gradient button uses var(--gradient-card-1)
- Entire card clickable, navigates to listing
- User approved: Card name, gradient drawn inside, navigates on click, image bg uses --color-neutral-06
