---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-3963
facts_complete: true
open_questions: 0
---

# Tabs Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Update existing starter Tabs to match Airbnb UI Kit Tabs design
- Figma file: Airbnb UI Kit (Community), node 234:3963 "Tabs"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "A toggle allows the user to switch between two mutually exclusive options" | Tab navigation between content panels | Confirmed |
| Two types | "Underline Tabs" and "Pill Tabs" | variant="line" and variant="pill" | Confirmed |
| Keyboard | Arrow keys between tabs | WAI-ARIA tabs pattern (already implemented) | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/Tabs/Tabs.tsx` (starter)
- Changes needed:
  - Add "pill" variant (replace or supplement "contained")
  - Update typography to 14pt Semibold for active tabs
  - Update colors to match Airbnb design
- Files to modify:
  - `src/components/Tabs/Tabs.tsx`
  - `src/components/Tabs/Tabs.css`
  - `src/components/Tabs/Tabs.stories.tsx`

## 4. Nested parts

The Figma "Underline Tabs" and "Pill Tabs" instances are **internal variants of this Tabs component**, not separate nested kit components. They represent the same tabs in different visual styles.

- Confirmed absence of nested kit instances: The Tabs component does not import other kit components.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 239:3069 — Underline Tab 40×65 | facts file | default inactive | base state | base | no | :default | confirmed |
| 239:3071 — Underline Tab 40×65 | facts file | hover | hover state | text darker | no | :hover | confirmed |
| 239:3074 — Underline Tab 60×75 | facts file | active/selected | selected state | underline + color | no | aria-selected | confirmed |
| 239:3077 — Underline Tab 40×49 | facts file | disabled | disabled state | opacity | no | :disabled | confirmed |
| 239:3085 — Pill Tab 310×41 | facts file | pill container | pill variant | bg + radius | no | variant="pill" | confirmed |
| 239:3086 — Pill Tab 310×41 | facts file | pill inactive | pill default | — | no | :default | confirmed |
| 239:3087 — Pill Tab 310×41 | facts file | pill active | pill selected | filled bg | no | aria-selected | confirmed |

- Focus ring: 2px solid primary color
- Underline: primary color, 2px height
- Pill selected: filled bg (#EBEBEB), semibold text

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Tab text (inactive) | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | Gray text |
| Tab text (active) | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark text |
| Tab text (hover) | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark on hover |
| Underline | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark underline |
| Pill bg (container) | #EBEBEB | neutral-02 | surface | var(--color-surface) | ✓ | Light gray |
| Pill bg (selected) | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White selected |
| Border | #D3D3D3 | neutral-04 | — | direct primitive | — | Light border |
| Disabled text | #B0B0B0 | neutral-06 | text-disabled | var(--color-text-disabled) | ✓ | Light text |

- Underline tabs: dark underline for selected, secondary text for inactive
- Pill tabs: white selected pill on gray container bg

## 7. Icons and assets

- No SVG icons found in the Figma read for this Tabs node

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| items | Tab list | TabItem[] | Tab definitions | — | Confirmed |
| variant | Figma types | "line" \| "pill" | Visual style | — | Confirmed |
| defaultTab | Initial tab | string | Starting tab | — | Confirmed |
| onTabChange | Selection callback | function | Called on change | Arrow keys | Confirmed |
| orientation | Layout | "horizontal" \| "vertical" | Tab direction | — | Confirmed |
| label | Accessible name | string | aria-label | — | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard tabs behavior confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Line variant | Underline on selected | Computed style | pnpm ai:check Tabs |
| Pill variant | Filled bg on selected | Visual check | Storybook |
| Hover state | Text darkens | Real pointer | pnpm ai:verify Tabs |
| Focus state | 2px primary ring | Tab key | Visual check |
| Keyboard nav | Arrow keys work | Play function | Story play |
| Disabled state | No interaction | Visual check | Storybook |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Update existing Tabs to Airbnb design
- Add "pill" variant alongside "line" variant
- Typography: 14pt Semibold active, 14pt Regular inactive
- Line: dark underline, secondary inactive text
- Pill: white selected on gray container
- Keeps existing features: ARIA tabs, keyboard nav, orientation
