---
kind: page
site: Airbnb
revision: 13
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/Listing.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

## page-spec

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "eb64d3f0a7066f77f14d0d61bc0803e50676c4395da2761595d6db8f08aa7b43",
      "cssHash": "70b165ed6a52db5ab0470012ba6b1ab8d2507b9c65f351efd38960f287858929",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Button": {
      "codeHash": "864ac6ca2b7fb5629e14d6c7a7444197fe0387211b35eca74e24115eba22c4e6",
      "cssHash": "8ae43d32f8bfdb3db03e08fd1129e4ea5cae8a70017466395af23f28af2a736a",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Card": {
      "codeHash": "a6e34294fde8d6260e9466a718989ef72692f2bc9dfb9afbc30d3f1d5feb89a8",
      "cssHash": "fb9a3c8f4a10fb2119e255c93db1d4b5331f7ebbf30452bfed2871249a3c8936",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Chip": {
      "codeHash": "0f420428225ab0f223c57a9861b4554b5ccb5f05205ef0f3c45d6b7c4b2a5755",
      "cssHash": "84a14ceb7674b235227f7fb8c02fbb78293881393423fa834fcecfff8404d3b8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Tabs": {
      "codeHash": "3565a5c4affcd0616a49fad6cd4204407fc5e58773c080ce361e89e1212a78ca",
      "cssHash": "7c73d78a8d17bfa2ff68178be85c5081ec10b1175b16c7ff75b78d88fbb8609e",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    },
    "Badge": {
      "codeHash": "bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2",
      "cssHash": "0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f88192564a284534f7bbcfa71a844e6a4df0bb9067003b9caa9f3c54299a5774"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home · Airbnb",
      "evidence": "Figma screen my-website/figma/Home.png (node 312:2208). Specs: my-docs/specs/plan.md.",
      "responsive": "Desktop 1440px. 4 stay cards per row. 80px left/right margin (48px for Inspiration and Footer).",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-component",
              "component": "Navigation",
              "props": { "size": "default" },
              "children": [
                {
                  "id": "nav-title",
                  "component": "Text",
                  "props": { "as": "h1" },
                  "children": ["Start Your Trip with Airbnb"],
                  "states": ["default"]
                }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "search",
          "items": [
            {
              "id": "search-where",
              "component": "Search",
              "props": { "size": "md", "label": "Where", "placeholder": "Where" },
              "states": ["default"]
            },
            {
              "id": "search-checkin",
              "component": "Search",
              "props": { "size": "md", "label": "Check-in", "placeholder": "Check-in" },
              "states": ["default"]
            },
            {
              "id": "search-checkout",
              "component": "Search",
              "props": { "size": "md", "label": "Check-out", "placeholder": "Check-out" },
              "states": ["default"]
            },
            {
              "id": "search-who",
              "component": "Search",
              "props": { "size": "md", "label": "Who", "placeholder": "Who" },
              "states": ["default"]
            },
            {
              "id": "search-button",
              "component": "IconButton",
              "props": { "variant": "primary", "size": "lg", "label": "Search" },
              "states": ["default"],
              "bindings": {
                "onClick": { "name": "handleSearch", "purpose": "Filter stays by place typed in Where. If no match, show 'No stays found.'" }
              }
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "reservations-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Your reservations"],
              "states": ["default"]
            },
            {
              "id": "reservation-card-1",
              "component": "Card",
              "props": { "variant": "reservation" },
              "children": ["Your reservation · CANCELED · tiny house, tiny farm · XMPQKAPZ6D"],
              "states": ["default"]
            },
            {
              "id": "reservation-card-2",
              "component": "Card",
              "props": { "variant": "reservation" },
              "children": ["Your reservation · CANCELED · tiny house, tiny farm · XMPQKAPZ6D"],
              "states": ["default"]
            },
            {
              "id": "reservation-card-3",
              "component": "Card",
              "props": { "variant": "reservation" },
              "children": ["Your reservation · CANCELED · tiny house, tiny farm · XMPQKAPZ6D"],
              "states": ["default"]
            },
            {
              "id": "reservation-card-4",
              "component": "Card",
              "props": { "variant": "reservation" },
              "children": ["Your reservation · CANCELED · tiny house, tiny farm · XMPQKAPZ6D"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stays",
          "items": [
            {
              "id": "stays-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Stay in Seoul"],
              "states": ["default"]
            },
            {
              "id": "category-chips",
              "component": "Chip",
              "props": { "selected": true, "size": "default" },
              "children": ["Hotels"],
              "states": ["default"]
            },
            {
              "id": "category-chip-2",
              "component": "Chip",
              "props": { "selected": false, "size": "default" },
              "children": ["Motel"],
              "states": ["default"]
            },
            {
              "id": "category-chip-3",
              "component": "Chip",
              "props": { "selected": false, "size": "default" },
              "children": ["Guesthouse"],
              "states": ["default"]
            },
            {
              "id": "category-chip-4",
              "component": "Chip",
              "props": { "selected": false, "size": "default" },
              "children": ["Resort"],
              "states": ["default"]
            },
            {
              "id": "service-tabs",
              "component": "Tabs",
              "props": { "variant": "line", "size": "md", "label": "Service tabs", "items": [
                { "id": "all", "label": "All", "content": "" },
                { "id": "homes", "label": "Homes", "content": "" },
                { "id": "hotels", "label": "Hotels", "content": "" },
                { "id": "experiences", "label": "Experiences", "content": "" },
                { "id": "services", "label": "Services", "content": "" }
              ]},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Inspiration for future getaways"],
              "states": ["default"]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": { "variant": "pill", "size": "md", "label": "Inspiration categories", "items": [
                { "id": "popular", "label": "Popular", "content": "" },
                { "id": "arts", "label": "Arts & culture", "content": "" },
                { "id": "beach", "label": "Beach", "content": "" },
                { "id": "mountains", "label": "Mountains", "content": "" },
                { "id": "outdoors", "label": "Outdoors", "content": "" },
                { "id": "things", "label": "Things to do", "content": "" },
                { "id": "tips", "label": "Travel tips & inspiration", "content": "" },
                { "id": "apartments", "label": "Airbnb-friendly apartments", "content": "" }
              ]},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support",
              "component": "Text",
              "props": { "as": "h3" },
              "children": ["Support"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting",
              "component": "Text",
              "props": { "as": "h3" },
              "children": ["Hosting"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb",
              "component": "Text",
              "props": { "as": "h3" },
              "children": ["Airbnb"],
              "states": ["default"]
            },
            {
              "id": "footer-copy",
              "component": "Text",
              "props": {},
              "children": ["© 2026 Airbnb, Inc."],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Listing · Airbnb",
      "evidence": "Figma screen my-website/figma/Listing.png (node 312:2523). Specs: my-docs/specs/plan.md.",
      "responsive": "Desktop 1440px. Two-column: content left, booking card right.",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-component",
              "component": "Navigation",
              "props": { "size": "default" },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "title",
          "items": [
            {
              "id": "listing-title",
              "component": "Text",
              "props": { "as": "h1" },
              "children": ["Kalani's guesthouse TAHAA"],
              "states": ["default"]
            },
            {
              "id": "listing-subtitle",
              "component": "Text",
              "props": {},
              "children": ["Entire home in Gangneung-si, South Korea"],
              "states": ["default"]
            },
            {
              "id": "listing-details",
              "component": "Text",
              "props": {},
              "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "actions",
          "items": [
            {
              "id": "share-button",
              "component": "Button",
              "props": { "variant": "secondary" },
              "children": ["공유하기"],
              "states": ["default"]
            },
            {
              "id": "save-button",
              "component": "Button",
              "props": { "variant": "secondary" },
              "children": ["저장"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "guest-favourite",
          "items": [
            {
              "id": "favourite-badge",
              "component": "Badge",
              "props": { "tone": "success" },
              "children": ["Guest favourite"],
              "states": ["default"]
            },
            {
              "id": "favourite-text",
              "component": "Text",
              "props": {},
              "children": ["One of the most loved homes on Airbnb, according to guests."],
              "states": ["default"]
            },
            {
              "id": "rating",
              "component": "Text",
              "props": {},
              "children": ["4.98 · 487 Reviews"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "info",
          "items": [
            {
              "id": "info-top",
              "component": "Text",
              "props": {},
              "children": ["Top 10% of homes"],
              "states": ["default"]
            },
            {
              "id": "info-beach",
              "component": "Text",
              "props": {},
              "children": ["Near Anmok Beach"],
              "states": ["default"]
            },
            {
              "id": "info-kitchen",
              "component": "Text",
              "props": {},
              "children": ["Roomy home with a full kitchen"],
              "states": ["default"]
            },
            {
              "id": "info-cleanliness",
              "component": "Text",
              "props": {},
              "children": ["Guests praise the cleanliness"],
              "states": ["default"]
            },
            {
              "id": "info-host",
              "component": "Text",
              "props": {},
              "children": ["Hosted by 준구 · Superhost · 6 years hosting"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "description",
          "items": [
            {
              "id": "description-text",
              "component": "Text",
              "props": {},
              "children": ["Description text placeholder."],
              "states": ["default"]
            },
            {
              "id": "show-more",
              "component": "Link",
              "props": { "variant": "default", "size": "md" },
              "children": ["Show more"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "sleep",
          "items": [
            {
              "id": "sleep-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Where you'll sleep"],
              "states": ["default"]
            },
            {
              "id": "bedroom-1",
              "component": "Card",
              "props": {},
              "children": ["Bedroom 1 · 1 queen bed"],
              "states": ["default"]
            },
            {
              "id": "bedroom-2",
              "component": "Card",
              "props": {},
              "children": ["Bedroom 2 · 1 queen bed"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "book",
          "items": [
            {
              "id": "book-price",
              "component": "Text",
              "props": {},
              "children": ["$460/night"],
              "states": ["default"]
            },
            {
              "id": "book-reserve",
              "component": "Button",
              "props": { "variant": "primary" },
              "children": ["Reserve"],
              "states": ["default"],
              "bindings": {
                "onClick": { "name": "handleReserveClick", "purpose": "Show 'Thanks! This is a demo — no booking was made.'" }
              }
            },
            {
              "id": "book-total",
              "component": "Text",
              "props": {},
              "children": ["Total before taxes $2,400"],
              "states": ["default"]
            },
            {
              "id": "book-note",
              "component": "Text",
              "props": {},
              "children": ["You won't be charged yet"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Inspiration for future getaways"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-copy",
              "component": "Text",
              "props": {},
              "children": ["© 2026 Airbnb, Inc."],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy | Figma screens Home (312:2208) and Listing (312:2523). Copy from my-docs/specs/plan.md. | All sections from specs included: nav, search, reservations, stays with chips/tabs, inspiration, footer. Listing has title, actions, guest favourite, info, description, sleep, book, inspiration, footer. | Approved |
| Parts | 10 parts: Navigation, Link, Search, Button, Card, Text, Chip, Tabs, IconButton, Badge. All approved_scope or starter. | Unchanged starter parts and reviewed Chip/Tabs. | Approved |
| Routes and actions | Home `/`, Listing `/listing`. All demo actions. | Stay card click: nothing for now. Reserve: demo message. Heart: toggle. Chips/tabs: select only. | Approved |
| Layout tokens, viewports | Desktop 1440px. 80px margins (48px for Inspiration/Footer). 4 cards per row. | From my-docs/specs/plan.md section 5. | Approved |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | All facts from specs included. Approve plan? | Approved revision 11 | answered |
