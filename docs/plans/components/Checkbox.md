---
kind: component
component: Checkbox
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=232-2608
facts_complete: true
open_questions: 0
---

# Checkbox Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Update existing starter Checkbox to match Airbnb UI Kit Checkboxes design
- Figma file: Airbnb UI Kit (Community), node 232:2608 "Checkboxes"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "A checkbox allows the user to select or deselect one or multiple options from a set of choices by clicking a small box." | Standard checkbox with native input | Confirmed |
| Clickable area | Checkbox box + label | Native `<input type="checkbox">` with label | Confirmed |
| Keyboard | Space toggles | Native browser behavior | Confirmed |
| Sizes | 24×24 and 32×32 instances | Two sizes: default (24px) and large (32px) | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/Checkbox/Checkbox.tsx` (starter)
- Changes needed:
  - Add `size` prop for default (24px) and large (32px)
  - Update typography to 14pt Regular (default label)
  - Update colors to use approved semantic tokens
  - Custom checkbox visual (rounded square with checkmark)
- Files to modify:
  - `src/components/Checkbox/Checkbox.tsx`
  - `src/components/Checkbox/Checkbox.css`
  - `src/components/Checkbox/Checkbox.stories.tsx`

## 4. Nested parts

The Figma "Checkboxes" and "Checkboxes with labels" instances are **internal variants of this Checkbox component**, not separate nested kit components. They represent the same checkbox in different size × state × label combinations.

- Confirmed absence of nested kit instances: The Checkbox component does not import other kit components.
- Checkmark SVG is drawn inside this part (simple check path).

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 238:3143 — Checkbox 24×24 | facts file | unchecked default | base state | base | no | :default | confirmed |
| 238:3144 — Checkbox 24×24 | facts file | checked | checked state | bg + checkmark | check | :checked | confirmed |
| 238:3145 — Checkbox 24×24 | facts file | hover | hover state | border change | no | :hover | confirmed |
| 238:3146 — Checkbox 32×32 | facts file | unchecked large | large size | size only | no | size="large" | confirmed |
| 238:3147 — Checkbox 32×32 | facts file | checked large | large + checked | size + check | check | size="large" | confirmed |
| 238:3148 — Checkbox 24×24 | facts file | disabled | disabled state | opacity | no | :disabled | confirmed |
| 238:3125–238:3142 — With labels | facts file | various | labeled variants | label text | no | label prop | confirmed |

- Focus ring: 2px solid primary color, 2px offset
- Checkmark: simple SVG path drawn inside the component
- All states use CSS pseudo-classes

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Box border (unchecked) | #C2C2C2 | neutral-05 | border-strong | var(--color-border-strong) | ✓ | Approved token |
| Box bg (checked) | #FF385C | primary-02 | primary | var(--color-primary) | ✓ | Airbnb red |
| Checkmark | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | White on red |
| Box border (hover) | #5E5E5E | neutral-08 | — | direct primitive | — | Darker on hover |
| Label text | #222222 | shade-02 | text | var(--color-text) | ✓ | Approved token |
| Disabled text | #C2C2C2 | neutral-05 | text-disabled | var(--color-text-disabled) | ✓ | Approved token |
| Disabled box | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Lighter border |

- Box border uses border-strong when unchecked
- Checked state uses primary color for background
- Hover darkens the border

## 7. Icons and assets

- Checkmark is a simple SVG path drawn inside the component
- No external icon files needed

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| checked | Standard checkbox | boolean | Controlled state | — | Confirmed |
| defaultChecked | Standard checkbox | boolean | Uncontrolled initial | — | Confirmed |
| onChange | Standard checkbox | function | Toggle callback | Space key | Confirmed |
| indeterminate | Figma state | false \| true | Third state | — | Confirmed |
| size | Figma sizes | "default" \| "large" | Box size (24/32px) | — | Confirmed |
| label | Label text | string | Text next to box | — | Confirmed |
| disabled | Figma Disabled | false \| true | Visual + no interaction | Native disabled | Confirmed |
| invalid | Error state | false \| true | Red outline + label | — | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard checkbox behavior confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Correct border, size | Computed style | pnpm ai:check Checkbox |
| Checked state | Primary bg, white check | Visual check | Storybook |
| Hover state | Darker border | Real pointer | pnpm ai:verify Checkbox |
| Disabled state | Opacity, no click | Play function | Story play |
| Indeterminate | Dash or line | Visual check | Storybook |
| Large size | 32×32 box | DOM measurement | Visual check |
| Focus state | 2px primary ring | Tab key | Visual check |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Checkbox`, `pnpm ai:verify Checkbox`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Two sizes: default (24px) and large (32px)
- Custom checkbox visual with checkmark SVG
- Colors: border-strong unchecked, primary checked, text for labels
- Keeps existing features: indeterminate, invalid, native input
