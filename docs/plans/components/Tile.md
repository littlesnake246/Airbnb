---
kind: component
component: Tile
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=235-2115
facts_complete: true
open_questions: 0
---

# Tile Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Update existing starter Tile to match Airbnb UI Kit Tiles design
- Figma file: Airbnb UI Kit (Community), node 235:2115 "Tiles"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "A tile represents a single, rectangular item in a grid or matrix, often used to display related information" | Category/selection tile with icon and label | Confirmed |
| Clickable area | Full tile | Native click handling | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/Tile/Tile.tsx` (starter)
- Changes needed:
  - Update bg to white (#FFFFFF) instead of surface-raised
  - Update border color to neutral-03 (#DDDDDD)
  - Update typography to 16pt Semibold for title, 14pt for label
  - Update hover/selected states to match Airbnb design
- Files to modify:
  - `src/components/Tile/Tile.css`
  - `src/components/Tile/Tile.stories.tsx`

## 4. Nested parts

The Figma "Sleep Card", "Property Type", and "Sleep Areas" instances are **internal variants of this Tile component**, not separate nested kit components. They represent the same tile in different sizes/configurations.

- Confirmed absence of nested kit instances: The Tile component does not import other kit components.
- Icons are provided by the user via children.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 239:3556 — Property Type 166×123 | facts file | default | base state | base | icon slot | :default | confirmed |
| 239:3557 — Property Type 166×123 | facts file | hover | hover state | border/shadow | icon slot | :hover | confirmed |
| 239:3555 — Sleep Card 207×143 | facts file | larger card | card variant | larger | image slot | variant="base" | confirmed |
| 239:3629 — Sleep Areas 24×24 | facts file | small icon tile | compact size | smaller | icon only | size="compact" | confirmed |

- Focus ring: 2px solid primary color
- Selected state: primary border + checkmark

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Tile bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White background |
| Tile border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Light border |
| Title text | #222222 | shade-02 | text | var(--color-text) | ✓ | 16pt Semibold |
| Label text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | 14pt Regular |
| Hover border | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark border on hover |
| Selected border | #FF385C | primary-02 | primary | var(--color-primary) | ✓ | Primary border |
| Surface bg | #F7F7F7 | neutral-01 | surface | var(--color-surface) | ✓ | For compact tiles |

- Tile uses white bg (not surface-raised)
- Hover darkens border
- Selected uses primary color

## 7. Icons and assets

- Icons are provided by user via children
- No SVG icons found in the Figma read for this Tiles node

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| variant | Figma types | "base" \| "clickable" \| "selectable" \| "expandable" | Visual/interaction style | — | Confirmed |
| selected | Selection state | boolean | For selectable tiles | Space to toggle | Confirmed |
| disabled | Figma Disabled | boolean | Visual + no interaction | — | Confirmed |
| href | Link behavior | string | Renders as <a> | — | Confirmed |
| children | Content | ReactNode | Icon + label | — | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard tile behavior confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | White bg, correct border | Computed style | pnpm ai:check Tile |
| Hover state | Dark border | Real pointer | pnpm ai:verify Tile |
| Selected state | Primary border | Visual check | Storybook |
| Clickable behavior | onClick fires | Play function | Story play |
| Selectable toggle | Space/Enter works | Play function | Story play |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Tile`, `pnpm ai:verify Tile`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Update existing Tile to Airbnb design
- White bg, neutral-03 border, 16pt title, 14pt label
- Hover: dark border, selected: primary border
- Keeps existing features: clickable, selectable, expandable variants
