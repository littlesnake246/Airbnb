---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=232-1522
facts_complete: true
open_questions: 0
---

# Button Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Update existing starter Button to match Airbnb UI Kit Buttons design
- Figma file: Airbnb UI Kit (Community), node 232:1522 "Buttons"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "A button is a UI element that allows the user to initiate an action or command when clicked." | Standard action button | Confirmed |
| Clickable area | Full button bounds | Native `<button>` element | Confirmed |
| Click action | Triggers onClick callback | Standard button behavior | Confirmed |
| Keyboard/focus | Tab-focusable, Enter/Space activates | Native button keyboard handling + :focus-visible ring | Confirmed |
| Disabled | No interaction, visual change | `disabled` attribute + aria-disabled, opacity reduction | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/Button/Button.tsx` (starter)
- Changes needed:
  - Replace "outline" variant with "link" variant
  - Add "loading" state support
  - Update sizes: replace l/m/s with fullWidth/default/small
  - Update typography to 16pt Semibold (590 weight)
  - Update colors to use approved semantic tokens
- Files to modify:
  - `src/components/Button/Button.tsx`
  - `src/components/Button/Button.css`
  - `src/components/Button/Button.stories.tsx`

## 4. Nested parts

The Figma "Primary Buttons", "Secondary Buttons", "Tertiary Buttons", and "Links" instances are **internal variants of this Button component**, not separate nested kit components. They represent the same button rendered in different type × state × size combinations.

- Confirmed absence of nested kit instances: The Button component does not import other kit components. Icons (if any) would be drawn inside this part from Figma SVG assets.
- No SVG icons were found in the Figma read for this node.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 238:2812 — Primary Default | facts file | default state | Primary button | base state | no | :default | confirmed |
| 238:2807 — Primary Hover | facts file | :hover | Primary button | bg change | no | :hover | confirmed |
| 238:2810 — Primary Pressed | facts file | :active | Primary button | bg change | no | :active | confirmed |
| 238:2816 — Primary Focus | facts file | :focus-visible | Primary button | ring added | no | :focus-visible | confirmed |
| 238:2814 — Primary Loading | facts file | loading state | Primary button | spinner, no click | no | data-loading | confirmed |
| 238:2818 — Primary Disabled | facts file | :disabled | Primary button | opacity | no | :disabled | confirmed |
| 238:2808 — Primary Small | facts file | default + small | Primary button | smaller text | no | size="small" | confirmed |
| 238:2812 area — Primary Full-width | facts file | default + full | Primary button | width: 100% | no | size="fullWidth" | confirmed |
| 238:2819–238:2836 — Secondary all states | facts file | same pattern | Secondary button | different colors | no | variant="secondary" | confirmed |
| 238:2840–238:2854 — Tertiary all states | facts file | same pattern | Tertiary button | transparent bg | no | variant="tertiary" | confirmed |
| 238:2855–238:2862 — Links all states | facts file | same pattern | Link button | underline, link color | no | variant="link" | confirmed |

- Focus ring: 2px solid primary color, 2px offset (matches existing pattern)
- No icons found in Figma read
- All states use CSS pseudo-classes except Loading (data attribute)

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Primary bg | #FF385C | primary-02 | primary | var(--color-primary) | ✓ | Approved token |
| Primary hover | #F6475F | primary-01 | primary-hover | var(--color-primary-hover) | ✓ | Approved token |
| Primary pressed | #D03660 | accent-02 | primary-active | var(--color-primary-active) | ✓ | Approved token |
| Primary text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | Approved token |
| Secondary bg | #EBEBEB | neutral-02 | surface-raised | var(--color-surface-raised) | ✓ | Approved token |
| Secondary hover | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | For bg darkening |
| Secondary pressed | #D3D3D3 | neutral-04 | — | direct primitive | — | No semantic role; use primitive directly or add role |
| Secondary text | #222222 | shade-02 | text | var(--color-text) | ✓ | Approved token |
| Tertiary bg | transparent | — | — | transparent | ✓ | No fill |
| Tertiary text | #222222 | shade-02 | text | var(--color-text) | ✓ | Approved token |
| Link text | #004CC4 | link | info | var(--color-info) | ✓ | Approved token |
| Disabled (all) | opacity ~0.4 | — | — | opacity: 0.4 | ✓ | Consistent pattern |

- Background colors verified against Figma canvas (white page background)
- Secondary pressed uses neutral-04 which has no semantic role — propose using primitive directly
- All other colors map to approved semantic tokens

## 7. Icons and assets

- No SVG icons found in the Figma read for this Buttons node
- If icons are needed later, student must export them to my-assets/icons/

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| variant | Figma types | "primary" \| "secondary" \| "tertiary" \| "link" | Visual style | — | Confirmed |
| size | Figma sizes | "default" \| "small" \| "fullWidth" | Height and text size | — | Confirmed |
| loading | Figma Loading state | false \| true | Shows spinner, prevents click | Disabled when loading | Confirmed |
| disabled | Figma Disabled state | false \| true | Visual + no interaction | Native disabled | Confirmed |
| onClick | Standard button | — | Click callback | Enter/Space | Confirmed |
| type | HTML button | "button" | Form behavior | — | Confirmed |
| children | — | ReactNode | Button label | — | Confirmed |

## 9. Q&A and user decisions

| Q# | Item | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Which button types? | All 4 / Primary+Secondary / Primary only | All 4 types | resolved |
| Q-02 | Which states? | All / Basic only | All states | resolved |
| Q-03 | Component name? | Button / AirbnbButton | Button | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state colors | Match Figma | Computed style check | pnpm ai:check Button |
| All states (hover/pressed/focus) | Correct CSS | Real pointer + keyboard | pnpm ai:verify Button |
| Loading state | Spinner shown, no click | Play function | Story play |
| Disabled state | No click, visual change | Play function | Story play |
| Sizes (default/small/fullWidth) | Correct dimensions | DOM measurement | Visual check |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Changes from starter: Replace "outline" with "link", add loading state, update sizes, update typography
- Typography: 16pt Semibold (590) for default, 13pt Semibold for small
- Colors: Use approved semantic tokens from tokens.md
