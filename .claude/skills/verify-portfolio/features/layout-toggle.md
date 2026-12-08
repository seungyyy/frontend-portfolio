# Layout toggle (아티클 뷰 / 스플릿 뷰)

Segmented control that narrows the page to a single reading column (`LayoutToggle` in `app/_components/preference-toggles.tsx`, Tailwind `article:` variant in `app/globals.css`).

## Sub-features

- 아티클 뷰 sets `<html data-layout="article">`, and `main` max-width goes from 1152px (6xl) to 820px.
- 스플릿 뷰 removes `data-layout`.
- The choice persists in `localStorage.layout` and is applied pre-paint on reload.
- The active segment is highlighted through the `article:` variant.

## How to get to it (user POV)

Header, left of the theme button. It is only visible at ≥1024px (`hidden lg:inline-flex`).

## Driving it with playwright-core

`node $S/drive.mjs layout-toggle` (default 1440×900). Handles: `getByRole('button', { name: '아티클 뷰' })` and `'스플릿 뷰'`. Proof: `html[data-layout]`, `getComputedStyle(main).maxWidth` polled with `t.until`, `localStorage.layout`, and the width right after reload.

## Gotchas

- `main` has `transition-all`, and computed max-width reads 1152px for about 200ms after the click. Read once and you'll falsely conclude the toggle is broken.
- Below 1024px the control is hidden and the 820px cap doesn't apply, so don't run this journey with `--mobile`.
