# Theme toggle

Header button that switches the whole page between light and dark (`app/_components/preference-toggles.tsx`, pre-paint script in `app/layout.tsx`).

## Sub-features

- Click flips `<html data-theme>` between `light` and `dark`.
- The choice persists in `localStorage.theme` and is applied before first paint on reload, with no flash.
- With no stored choice, the theme follows the OS `prefers-color-scheme`.
- The button label shows the target theme: "Dark" while light, "Light" (with a sun icon) while dark.

## How to get to it (user POV)

Header, top right, the pill labeled "Dark" or "Light". It is visible at every width.

## Driving it with playwright-core

`node $S/drive.mjs theme-toggle`, or with `--dark` to start from an OS dark scheme. Handle: `getByRole('button', { name: '테마 전환' })`. Proof: `html[data-theme]`, `localStorage.getItem('theme')`, a change in `getComputedStyle(document.body).backgroundColor` (light `rgb(250, 249, 246)`, dark `rgb(11, 11, 14)`), and the value after `page.reload()`.

## Gotchas

- The icon and label switch via the CSS `dark:` variant, not React state, so assert visibility (`getByText('Dark', { exact: true }).isVisible()`), not DOM presence; both spans are always in the DOM.
- Each run uses a fresh context, so a previous run's stored theme never leaks in.
