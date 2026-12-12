---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/?node-id=234-2096
palette_hash: ba01bd36b410e436def01924c0cf7bf9fa8646cdf0a421aa4f0026d531ba42e9
content_hash: 32d63b5c7adda19673c4e919c47547a39bd627f3b08d530e2b0a36549ce2c6b8
open_questions: 0
---
# Color role plan — Airbnb UI Kit

Student Figma file: Airbnb UI Kit (Community), Colors page (245:3518).
Imported 20 colors. Typography defaults stay unchanged.

All role mappings below are AI proposals (Figma did not declare semantic roles).
Reasons are based on Figma color names and stated usage descriptions.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 234:2096 | #FFFFFF | Shades — white base for page backgrounds |
| surface | neutral-02 | 234:2096 | #EBEBEB | Neutrals — lightest neutral for card/surface backgrounds |
| surface-raised | neutral-03 | 234:2096 | #DDDDDD | Neutrals — slightly elevated surface |
| border | neutral-04 | 234:2096 | #D3D3D3 | Neutrals — subtle divider/border |
| border-strong | neutral-07 | 234:2096 | #717171 | Neutrals — more visible border |
| text | shade-02 | 234:2096 | #222222 | Shades — darkest shade for primary body text |
| text-secondary | neutral-07 | 234:2096 | #717171 | Neutrals — mid-neutral for secondary/hint text |
| text-disabled | neutral-04 | 234:2096 | #D3D3D3 | Neutrals — light neutral for disabled text |
| primary | primary-02 | 234:2096 | #FF385C | Primary — Airbnb brand red, base button color |
| primary-hover | primary-02 | 234:2096 | #FF385C | Primary — same as primary (no darker variant available) |
| primary-active | primary-02 | 234:2096 | #FF385C | Primary — same as primary (no darker variant available) |
| on-primary | shade-01 | 234:2096 | #FFFFFF | Shades — white text on primary red backgrounds |
| danger | shade-02 | 234:2096 | #222222 | Shades — darkest available for danger (no error color) |
| success | neutral-08 | 234:2096 | #5E5E5E | Neutrals — darkest neutral for success (no green available) |
| warning | neutral-07 | 234:2096 | #717171 | Neutrals — mid-neutral for warning (no orange available) |
| info | neutral-07 | 234:2096 | #717171 | Neutrals — mid-neutral for info (no blue available) |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 13.35:1 | pass |
| text | surface-raised | 11.71:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.09:1 | warning |
| text-secondary | surface-raised | 3.59:1 | warning |
| text-disabled | bg | 1.50:1 | disabled (exempt) |
| text-disabled | surface | 1.26:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.10:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.52:1 | warning |
| on-primary | primary-active | 3.52:1 | warning |
| danger | bg | 15.91:1 | pass |
| danger | surface | 13.35:1 | pass |
| warning | bg | 4.88:1 | pass |
| warning | surface | 4.09:1 | warning |
| success | bg | 6.48:1 | pass |
| success | surface | 5.44:1 | pass |
| info | bg | 4.88:1 | pass |
| info | surface | 4.09:1 | warning |
<!-- token-contrast:end -->

## Student review

- Q: Use these color roles as shown? → A: Use these roles (Recommended) (chosen in chat)
- Q: Which color for warning? → A: accent-02 #D03660 (chosen in chat)
- Typography defaults stay unchanged; no typography plan needed.
- `pnpm ds:apply-token-plan --prepare` computes contrasts and hashes (does not approve).
- After student approves, set `status: approved` and run `pnpm ds:apply-token-plan`.
