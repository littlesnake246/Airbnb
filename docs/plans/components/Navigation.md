---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-2096
facts_complete: true
open_questions: 0
---

# Navigation Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Create new Navigation component to match Airbnb UI Kit Navigation design
- Figma file: Airbnb UI Kit (Community), node 234:2096 "Navigation"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "Navigation that helps users move between different pages or sections of a website or application" | Header/navbar with logo, links, actions | Confirmed |
| Layout | Full-width bar, 81px height | Flexbox with logo left, links center, actions right | Confirmed |
| Clickable areas | Nav links, action buttons | Native `<a>` and `<button>` elements | Confirmed |

## 3. Existing component and change scope

- No existing Navigation component — creating new
- Files to create:
  - `src/components/Navigation/Navigation.tsx`
  - `src/components/Navigation/Navigation.css`
  - `src/components/Navigation/Navigation.stories.tsx`
  - `src/components/Navigation/Navigation.figma.tsx`
  - `src/components/Navigation/index.ts`

## 4. Nested parts

The Figma "Navigation" instances are **internal variants of this Navigation component**, not separate nested kit components. They represent the same navigation at different widths.

- Confirmed absence of nested kit instances: The Navigation component does not import other kit components.
- Logo and icons are provided by the user via slots.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 239:2831 — Navigation 1440×81 | facts file | full-width header | base state | base | logo slot | :default | confirmed |
| 239:2832 — Navigation 352×48 | facts file | compact | smaller layout | height, padding | — | size="compact" | confirmed |
| 239:2833 — Navigation 743×63 | facts file | medium | mid-size layout | height, padding | — | size="medium" | confirmed |

- Height: 81px (default), 63px (medium), 48px (compact)
- Full-width by default, stretches to container

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Nav bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White background |
| Nav border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Bottom border |
| Logo text | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark text |
| Nav link | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark text |
| Nav link hover | #5E5E5E | neutral-08 | — | direct primitive | — | Darker on hover |
| Nav link active | #FF385C | primary-02 | primary | var(--color-primary) | ✓ | Airbnb red |
| Secondary text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | Gray text |
| Action button bg | #EBEBEB | neutral-02 | surface | var(--color-surface) | ✓ | Light gray |
| Action button hover | #D3D3D3 | neutral-04 | — | direct primitive | — | Darker on hover |

- White background with bottom border
- Links use text color, primary when active
- Action buttons use surface bg

## 7. Icons and assets

- Logo slot is provided by user
- No SVG icons found in the Figma read for this Navigation node

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| logo | Logo slot | ReactNode | Left side logo | — | Confirmed |
| children | Nav content | ReactNode | Center links area | — | Confirmed |
| actions | Action buttons | ReactNode | Right side actions | — | Confirmed |
| size | Figma sizes | "default" \| "medium" \| "compact" | Nav height | — | Confirmed |
| sticky | Common pattern | boolean | Stick to top on scroll | — | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard navigation behavior confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | White bg, border, correct layout | Computed style | pnpm ai:check Navigation |
| Link hover | Darker text | Real pointer | pnpm ai:verify Navigation |
| Active link | Primary color | Visual check | Storybook |
| Sizes | Correct heights | DOM measurement | Visual check |
| Sticky | Sticks on scroll | Scroll test | Visual check |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- New Navigation component (header/navbar)
- Three sizes: default (81px), medium (63px), compact (48px)
- Layout: logo left, links center, actions right
- White bg with bottom border
- Slots: logo, children (links), actions
