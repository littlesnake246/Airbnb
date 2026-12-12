---
kind: component
component: Dropdown
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=233-1944
facts_complete: true
open_questions: 0
---

# Dropdown Component Plan — Airbnb UI Kit

## 1. Request and rules

- Request: Update existing starter Dropdown to match Airbnb UI Kit Drop Down design
- Figma file: Airbnb UI Kit (Community), node 233:1944 "Drop Down"
- Read at: 2026-12-02 (cached)
- Tokens: src/tokens/tokens.css (approved color roles)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|------|-----------------|-------------------|---------------|
| Component role | Figma: "A dropdown displays a list of options as a menu when clicked, allowing the user to choose one option from a list." | Select one option from a menu | Confirmed |
| Clickable area | Trigger button | Native `<button>` with combobox role | Confirmed |
| Keyboard | Arrow keys, Enter, Escape | WAI-ARIA combobox pattern (already implemented) | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/Dropdown/Dropdown.tsx` (starter)
- Changes needed:
  - Update typography to 16pt Regular for trigger, 14pt for options
  - Update shadow to Elevation 01 style
  - Update colors to use approved semantic tokens
  - Minor styling adjustments
- Files to modify:
  - `src/components/Dropdown/Dropdown.css`
  - `src/components/Dropdown/Dropdown.stories.tsx`

## 4. Nested parts

The Figma "Drop Down", "Menu / Open", and "Drop down / Open" instances are **internal variants of this Dropdown component**, not separate nested kit components. They represent the same dropdown in different states (closed/open).

- Confirmed absence of nested kit instances: The Dropdown component does not import other kit components.
- Chevron SVG is drawn inside this component.

## 5. Figma state × size matrix

| Node ID / Combination | Evidence | Event/State | Applied to | Differs from default | Icon | CSS/API | Status |
|---|---|---|---|---|---|---|---|
| 238:3327 — Dropdown 520×51 | facts file | closed default | base state | base | chevron | :default | confirmed |
| 238:3331 — Dropdown 520×51 | facts file | hover | hover state | border change | chevron | :hover | confirmed |
| 238:3333 — Dropdown 520×69 | facts file | focus | focus state | ring | chevron | :focus-visible | confirmed |
| 238:3336 — Dropdown 520×51 | facts file | disabled | disabled state | opacity | chevron | :disabled | confirmed |
| 238:3339 — Menu / Open 520×183 | facts file | open menu | listbox visible | shadow, list | chevron rotated | aria-expanded | confirmed |
| 238:3340 — Drop down / Open 243×254 | facts file | open compact | smaller menu | same pattern | — | — | confirmed |

- Focus ring: 2px solid primary color
- Open menu: Elevation 01 shadow
- Chevron rotates when open

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Trigger bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White background |
| Trigger border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Light border |
| Trigger text | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark text |
| Trigger hover border | #5E5E5E | neutral-08 | — | direct primitive | — | Darker on hover |
| Placeholder text | #B0B0B0 | neutral-06 | text-disabled | var(--color-text-disabled) | ✓ | Light text |
| Menu bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White background |
| Menu border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | Light border |
| Option hover bg | #F7F7F7 | neutral-01 | surface | var(--color-surface) | ✓ | Very light gray |
| Option selected bg | #222222 | shade-02 | text | var(--color-text) | ✓ | Dark bg |
| Option selected text | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | White text |
| Disabled trigger | opacity 0.4 | — | — | opacity: 0.4 | ✓ | Consistent pattern |

- Trigger uses white bg (not surface-raised)
- Selected option inverts colors (dark bg, white text)
- Menu uses Elevation 01 shadow

## 7. Icons and assets

- Chevron is a simple SVG path drawn inside the component
- No external icon files needed

## 8. Public API

| Prop / Event | Evidence | Default / Values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| items | Option list | DropdownOption[] | Menu options | — | Confirmed |
| value | Controlled value | string | Selected value | — | Confirmed |
| defaultValue | Uncontrolled | string | Initial value | — | Confirmed |
| onValueChange | Selection callback | function | Called on select | Enter/Space | Confirmed |
| label | Label text | string | Above trigger | — | Confirmed |
| placeholder | Empty state | string | "Select..." | — | Confirmed |
| helperText | Help text | string | Below trigger | — | Confirmed |
| disabled | Figma Disabled | false \| true | Visual + no interaction | Native disabled | Confirmed |
| invalid | Error state | false \| true | Red border + helper | — | Confirmed |

## 9. Q&A and user decisions

No questions needed — standard dropdown behavior confirmed by Figma design.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Closed state | Correct border, text | Computed style | pnpm ai:check Dropdown |
| Open state | Menu visible, shadow | Visual check | Storybook |
| Hover state | Darker border | Real pointer | pnpm ai:verify Dropdown |
| Option hover | Light gray bg | Real pointer | Visual check |
| Selected option | Dark bg, white text | Visual check | Storybook |
| Disabled state | Opacity, no click | Play function | Story play |
| Focus state | 2px primary ring | Tab key | Visual check |
| Keyboard nav | Arrow keys work | Play function | Story play |
| Type check | No TS errors | tsc | pnpm typecheck |
| Token guard | No primitive violations | ds:guard | pnpm ds:guard |

Required commands: `pnpm ai:check Dropdown`, `pnpm ai:verify Dropdown`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Update existing Dropdown to Airbnb design
- Typography: 16pt Regular trigger, 14pt options
- Shadow: Elevation 01 for open menu
- Colors: white bg, border, selected option inverts
- Keeps existing features: ARIA combobox, keyboard nav, click outside
