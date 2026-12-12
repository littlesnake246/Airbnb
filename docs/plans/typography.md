---
kind: typography
revision: 8
status: approved
source_url: https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/?node-id=234-2096
typography_hash: 8f856c516a7ebb1341a3dbca543eb1f4ad3c086fea71cb34ca46aa94f267f5ca
base_hash: ef6bc12b78bd4cf5ac2c74d49369f58e3f72109c0a5c396d29c64f58ec1d72ee
content_hash: 654784bea780dfd8731044c3bef89718837465ffff2c9702b55ea07275db2f4e
open_questions: 0
font_check: confirmed
---
# Typography Plan — SF Pro

Figma file/node: `?node-id=245-3518`, imported 2026-12-02.
Student chose SF Pro as the main font for all parts and pages. Line-height confirmed as 100% (multiplier 1.0).

Figma text styles used:
- Body Copy/12pt Regular — SF Pro, 12px, weight 400, line-height 100%
- Body Copy/18pt Semibold — SF Pro, 18px, weight 590, line-height 100%

<!-- typography-mappings:start -->
| 기존 CSS 토큰 | Figma 스타일 이름 | 필드 | 원본 값 | 단위/참조 확인 | 근거 |
|---|---|---|---|---|---|
| --font-sans | Body Copy/12pt Regular | family | SF Pro | - | Main font for all parts and pages, replacing system-ui fallback |
| --leading-normal | Body Copy/12pt Regular | lineHeight | 100 | percent | Student confirmed line-height 100 means 100% |
| --leading-tight | Body Copy/18pt Semibold | lineHeight | 100 | percent | Student confirmed line-height 100 means 100% |
<!-- typography-mappings:end -->

| 질문 | 선택지·영향 | 학생 답 | 상태 |
|---|---|---|---|
| Line-height unit | 100% vs 100px | 100% (multiplier 1.0) | answered |
| Main font | SF Pro vs system font | SF Pro | answered |

Student confirmation: font_check pending — SF Pro must show as Loaded in Storybook → Foundation → Typography before approval.
