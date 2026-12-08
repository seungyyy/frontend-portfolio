# Mobile section menu

Hamburger dropdown listing the section anchors (About Me, Experience, Projects (N), Skills), shown only below 768px (`app/_components/mobile-menu.tsx`).

## Sub-features

- The button toggles `nav#mobile-menu`. Its label switches between `메뉴 열기` and `메뉴 닫기`, and `aria-expanded` follows.
- Clicking a link closes the menu and smooth-scrolls to the section (URL hash updates).
- Escape closes it, and so does clicking the backdrop below the header.
- Widening to ≥768px hides it (the wrapper is `md:hidden`) but doesn't close it. Narrowing again shows it still open, by design.

## How to get to it (user POV)

On a phone-width screen, the square ☰ button at the far right of the header.

## Driving it with playwright-core

`node $S/drive.mjs mobile-menu --mobile` (390×844; the journey throws without `--mobile`). Handles: `getByRole('button', { name: '메뉴 열기' })`, `locator('nav#mobile-menu').getByRole('link', { name: 'Experience' })`. Proof: `aria-expanded`, menu visibility, `location.hash`, and the section's final `getBoundingClientRect().top` polled until it equals the CSS-defined offset.

## Gotchas

- `html { scroll-behavior: smooth }`: the scroll takes about 700ms and can pause mid-way, so poll for the final position rather than waiting for a "still" moment.
- Sections land **80px** from the top, set only by `html { scroll-padding-top: 5rem }`. Don't add `scroll-mt-*` to anchor targets: it stacks on top (this used to land at 160px). The journey asserts scroll-padding-top + scroll-margin-top, so it follows whatever the CSS defines.
- `#skills` is near the page bottom, so on tall viewports it can't reach 80px (lands ~160px at 1440×900 because scrollY hits its max). That's not a bug.
- The backdrop click isn't driven yet.
