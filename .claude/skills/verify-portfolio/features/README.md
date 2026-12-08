# Feature map: portfolio

One file per user-facing feature. Each names its journey in `scripts/journeys/`. When the app gains or changes a feature, update the doc and the journey together.

| Feature | Doc | Journey | Viewport |
| --- | --- | --- | --- |
| Dark/light theme toggle | [theme-toggle.md](theme-toggle.md) | `theme-toggle` | desktop (works at any width) |
| Article/split layout toggle | [layout-toggle.md](layout-toggle.md) | `layout-toggle` | desktop ≥1024px only |
| Mobile section menu | [mobile-menu.md](mobile-menu.md) | `mobile-menu --mobile` | <768px only |
| Copy email | [copy-email.md](copy-email.md) | `copy-email` | any |
| Project showcase mockups | [project-showcases.md](project-showcases.md) | `project-showcases` | desktop |

Not yet mapped: the desktop header nav anchors, the timeline links to `#project-*`, and the PlayOn showcase external link (it leaves the site, so verify the `href` and don't navigate).
