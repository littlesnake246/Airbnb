---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-2569
facts_complete: true
open_questions: 0
---

# Chip Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Create new Chip component to match Airbnb UI Kit Chips design
- Figma file: Airbnb UI Kit (Community), node 234:2569 "Chips"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "A chip represents a small, manageable piece of information or data, such as a tag, keyword, or selected item" | Filter/selection chip, clickable | Confirmed |
| Clickable area | Full chip | Native `<button>` element | Confirmed |
| Two types | "Chips" and "Map Chips" in Figma | Regular (default) and compact (map) sizes | Confirmed |

## 3. Existing component and change scope

- No existing Chip component — creating new
- Related: Tag component exists but has different features (tones, dismissible)
- Files to create:
  - `src/components/Chip/Chip.tsx`
  - `src/components/Chip/Chip.css`
  - `src/components/Chip/Chip.stories.tsx`
  - `src/components/Chip/Chip.figma.tsx`
  - `src/components/Chip/index.ts`

## 4. Nested parts

The Figma "Chips" and "Map Chips" instances are **internal variants of this Chip component**, not separate nested kit components. They represent the same chip in different size × state combinations.

- Confirmed absence of nested kit instances: The Chip component does not import other kit components.
- No SVG icons found in Figma read.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 238:3303 — Chip 59×40 | facts file | default unselected | base state | base | no | :default | confirmed |
| 238:3304 — Chip 59×40 | facts file | hover | hover state | bg change | no | :hover | confirmed |
| 238:3305 — Chip 53×36 | facts file | selected | selected state | bg + text change | no | data-selected | confirmed |
| 238:3306 — Chip 59×40 | facts file | disabled | disabled state | opacity | no | :disabled | confirmed |
| 238:3307 — Chip 65×46 | facts file | focus | focus state | ring | no | :focus-visible | confirmed |
| 238:3297–238:3302 — Map Chips | facts file | various | compact size | smaller | no | size="compact" | confirmed |

- Focus ring: 2px solid primary color
- Selected state: different background/text color
- All states use CSS pseudo-classes or data attributes

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Chip bg (unselected) | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White background |
| Chip border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Light border |
| Chip text | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark text |
| Chip hover bg | #EBEBEB | neutral-02 | surface | var(--color-surface) | ✓ | Light gray hover |
| Chip selected bg | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark bg when selected |
| Chip selected text | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White text when selected |
| Chip disabled | opacity 0.4 | — | — | opacity: 0.4 | ✓ | Consistent pattern |

- Unselected: white bg, dark text, light border
- Selected: dark bg, white text (inverted)
- Hover: light gray background

## 7. Icons and assets

- No SVG icons found in the Figma read for this Chips node
- Optional icon slot for future use

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| selected | Figma selected state | false \| true | Visual style + aria-pressed | — | Confirmed |
| size | Figma sizes | "default" \| "compact" | Chip dimensions | — | Confirmed |
| onClick | Clickable chip | function | Click callback | Enter/Space | Confirmed |
| disabled | Figma Disabled | false \| true | Visual + no interaction | Native disabled | Confirmed |
| icon | Optional slot | ReactNode | Icon before text | — | Confirmed |
| children | — | ReactNode | Chip label | — | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard chip behavior confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | White bg, border, correct text | Computed style | pnpm ai:check Chip |
| Selected state | Dark bg, white text | Visual check | Storybook |
| Hover state | Light gray bg | Real pointer | pnpm ai:verify Chip |
| Disabled state | Opacity, no click | Play function | Story play |
| Focus state | 2px primary ring | Tab key | Visual check |
| Compact size | Smaller dimensions | DOM measurement | Visual check |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Chip`, `pnpm ai:verify Chip`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- New Chip component (separate from Tag)
- Two sizes: default (~40px height) and compact (~29px height for map chips)
- Selected state inverts colors (dark bg, white text)
- Uses semantic tokens: bg, border, text, surface
- Typography: 14pt Semibold (590 weight)
