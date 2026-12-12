---
kind: component
component: Review
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=235-2442
facts_complete: true
open_questions: 0
---

# Review Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Create new Review component to match Airbnb UI Kit Reviews design
- Figma file: Airbnb UI Kit (Community), node 235:2442 "Reviews"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "A review displays a written or graphical evaluation of a product, service, or experience by a user or critic, often including a rating and comments." | Review card with avatar, name, rating, text | Confirmed |
| Layout | Two variants at different sizes | Flexible layout that adapts to content | Confirmed |

## 3. Existing component and change scope

- No existing Review component — creating new
- Files to create:
  - `src/components/Review/Review.tsx`
  - `src/components/Review/Review.css`
  - `src/components/Review/Review.stories.tsx`
  - `src/components/Review/Review.figma.tsx`
  - `src/components/Review/index.ts`

## 4. Nested parts

The Figma "Reviews" instances are **internal variants of this Review component**, not separate nested kit components. They represent the same review card at different sizes.

- Confirmed absence of nested kit instances: The Review component does not import other kit components.
- Avatar, star rating, and other elements are provided by the user via slots/props.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 239:2899 — Review 567×102 | facts file | wide/compact | horizontal layout | wider, shorter | — | :default | confirmed |
| 239:2900 — Review 309×196 | facts file | narrow/tall | vertical layout | narrower, taller | — | — | confirmed |

- Layout adapts based on content width
- No interactive states (display only)

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Card bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White background |
| Reviewer name | #222222 | shade-02 | text | var(--color-text) | ✓ | 16pt Semibold |
| Review text | #222222 | shade-02 | text | var(--color-text) | ✓ | 14pt Regular |
| Date/meta text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | Gray meta |
| Divider | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Light border |
| Star rating | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark stars |

- White background (no card border/shadow — just content)
- Divider line between reviews in a list

## 7. Icons and assets

- Star rating icons provided by user
- Avatar image provided by user
- No SVG icons found in the Figma read for this Reviews node

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| name | Reviewer name | string | Displayed prominently | — | Confirmed |
| date | Review date | string | Shown as meta text | — | Confirmed |
| avatar | Avatar image | ReactNode | Left side avatar | — | Confirmed |
| rating | Star rating | number (1-5) | Shows star rating | — | Confirmed |
| title | Review title | string | Optional title | — | Confirmed |
| children | Review text | ReactNode | Review body content | — | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard review display confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Correct layout, typography | Computed style | pnpm ai:check Review |
| Rating display | Stars render correctly | Visual check | Storybook |
| Long content | Wraps properly | Visual check | Storybook |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Review`, `pnpm ai:verify Review`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- New Review component (review card)
- Displays: avatar, name, date, rating, title, review text
- Typography: 16pt Semibold for name, 14pt Regular for text
- Colors: text, text-secondary, border tokens
- Flexible layout adapts to content
