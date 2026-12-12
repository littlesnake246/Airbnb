---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-1624
facts_complete: true
open_questions: 0
---

# TextInput Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Update existing starter TextInput to match Airbnb UI Kit Inputs design
- Figma file: Airbnb UI Kit (Community), node 234:1624 "Inputs"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "An input allows users to enter or select data, such as text, numbers, or options." | Single-line text input | Confirmed |
| Clickable area | Input field | Native `<input>` element | Confirmed |
| Keyboard | Standard text input | Native browser behavior | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/TextInput/TextInput.tsx` (starter)
- Changes needed:
  - Update bg to white (#FFFFFF) instead of surface-raised
  - Update border color to neutral-06 (#B0B0B0)
  - Update typography to 16pt Regular for input
  - Update error state colors (Error 01 bg, Error 02 border)
  - Add icon slot support
- Files to modify:
  - `src/components/TextInput/TextInput.tsx`
  - `src/components/TextInput/TextInput.css`
  - `src/components/TextInput/TextInput.stories.tsx`

## 4. Nested parts

The Figma "Inputs" and "Textarea" instances are **internal variants of this TextInput component**, not separate nested kit components. They represent the same input in different state × configuration combinations.

- Confirmed absence of nested kit instances: The TextInput component does not import other kit components.
- Icon slot is optional — user provides their own icon.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 239:2544 — Input 520×51 | facts file | default, no label/helper/icon | base state | base | no | :default | confirmed |
| 239:2545 — Input 520×51 | facts file | hover | hover state | border change | no | :hover | confirmed |
| 239:2513 — Input 520×90 | facts file | focus | focus state | ring | no | :focus-visible | confirmed |
| 239:2549 — Input 520×90 | facts file | filled | filled state | has value | no | — | confirmed |
| 239:2550 — Input 520×90 | facts file | error default | error state | red border | no | aria-invalid | confirmed |
| 239:2551 — Input 520×90 | facts file | error focus | error + focus | red ring | no | — | confirmed |
| 239:2532–239:2551 — Various | facts file | label/helper/icon combos | different layouts | height varies | optional | icon prop | confirmed |
| 239:2552 — Textarea 661×171 | facts file | textarea variant | multi-line | taller | no | separate component | confirmed |

- Focus ring: 2px solid primary color
- Error state: Error 02 (#C13515) border, Error 01 (#FEF8F6) background
- Icon slot on left side of input

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Input bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White background |
| Input border | #B0B0B0 | neutral-06 | — | direct primitive | — | Light gray border |
| Input text | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark text |
| Placeholder | #B0B0B0 | neutral-06 | text-disabled | var(--color-text-disabled) | ✓ | Light text |
| Label text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | Gray label |
| Helper text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | Gray helper |
| Hover border | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark border on hover |
| Error border | #C13515 | error-02 | danger | var(--color-danger) | ✓ | Red border |
| Error bg | #FEF8F6 | error-01 | — | direct primitive | — | Light red bg |
| Error helper | #C13515 | error-02 | danger | var(--color-danger) | ✓ | Red helper text |
| Disabled bg | #F7F7F7 | neutral-01 | surface | var(--color-surface) | ✓ | Light gray |
| Disabled text | #B0B0B0 | neutral-06 | text-disabled | var(--color-text-disabled) | ✓ | Light text |

- Input uses white bg (not surface-raised)
- Border uses neutral-06 directly (no semantic role)
- Error state uses Error 01 bg + Error 02 border

## 7. Icons and assets

- Icon slot is optional — user provides their own icon via `icon` prop
- No SVG icons found in the Figma read for this Inputs node

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| value | Standard input | string | Controlled value | — | Confirmed |
| defaultValue | Standard input | string | Uncontrolled initial | — | Confirmed |
| onChange | Standard input | function | Change callback | — | Confirmed |
| placeholder | Placeholder text | string | Empty state text | — | Confirmed |
| label | Label text | string | Above input | — | Confirmed |
| helperText | Help text | string | Below input | — | Confirmed |
| invalid | Figma Error | false \| true | Red border + helper | — | Confirmed |
| size | Figma sizes | "sm" \| "md" \| "lg" | Input height | — | Confirmed |
| icon | Icon slot | ReactNode | Left side icon | — | Confirmed |
| disabled | Figma Disabled | false \| true | Visual + no interaction | Native disabled | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard input behavior confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | White bg, correct border | Computed style | pnpm ai:check TextInput |
| Hover state | Dark border | Real pointer | pnpm ai:verify TextInput |
| Focus state | 2px primary ring | Tab key | Visual check |
| Error state | Red border, light red bg | Visual check | Storybook |
| Disabled state | Light bg, no interaction | Play function | Story play |
| Icon slot | Icon renders on left | Visual check | Storybook |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check TextInput`, `pnpm ai:verify TextInput`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Update existing TextInput to Airbnb design
- White bg, neutral-06 border, 16pt input text
- Error state: Error 01 bg + Error 02 border
- Add icon slot on left side
- Keeps existing features: label, helper text, invalid, sizes
