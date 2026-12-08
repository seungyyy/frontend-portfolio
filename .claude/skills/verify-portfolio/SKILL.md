---
name: verify-portfolio
description: Drive the portfolio site (Next.js 16 single page, app/page.tsx) in real headless Chrome to prove a UI change works — theme/layout toggles, mobile menu, copy-email, and the interactive project showcases. Use after changing anything under app/ or consts/, or when asked to verify, screenshot, or check the portfolio in a browser.
---

# Verify the portfolio

The app is one page (`/`) with sections `#about`, `#experience`, `#projects` (articles `#project-form`, `#project-sso`, `#project-dx`, `#project-token`, `#project-playon`), `#skills`. User state lives in `<html data-theme>` / `<html data-layout>` and `localStorage` (`theme`, `layout`). There is no backend, auth, or seed data.

Everything below runs from the repo root. Scripts are in `.claude/skills/verify-portfolio/scripts/`; call them by path.

```
S=.claude/skills/verify-portfolio/scripts
$S/launch.sh                          # clone working tree, start isolated next dev on :3107
$S/doctor.sh                          # read-only: worth driving?
node $S/drive.mjs theme-toggle        # one journey → evidence dir; exit 0 = proven
node $S/drive.mjs mobile-menu --mobile
$S/cleanup.sh                         # stop our instance; evidence kept
```

## Launch

`launch.sh` does not run in the repo. Next 16 permits one `next dev` per directory, and the user usually has their own on **:3000**. Never stop it, and never drive it for proofs. Instead the script:

1. Stops any previous verify instance (via `cleanup.sh`) and refuses if `:3107` is held by a process it did not start. Override the port with `VERIFY_PORT=31xx`.
2. Installs the driver once: `playwright-core` into `~/.cache/verify-portfolio/tools`, using the installed **Google Chrome** (`channel: 'chrome'`, so there is no browser download). Nothing is added to the repo's `package.json`.
3. Makes an APFS copy-on-write clone of the working tree, uncommitted edits included, minus `.next` and `.git`, at `~/.cache/verify-portfolio/instance-3107` (about 4s).
4. Starts `next dev -p 3107` in the clone. It is **ready** when `GET /` returns HTML whose `<title>` starts with `이승연`, not merely when the port opens. Prints `READY http://localhost:3107 (pid …)`.

The clone does **not** hot-reload your repo edits. After editing, re-run `launch.sh`, which restarts the instance with a fresh clone. `doctor.sh` flags a stale clone.

Teardown is `cleanup.sh`.

## Doctor

`doctor.sh` is read-only and exits 0 only if all of these hold: the recorded pid is alive; `:3107` is owned by that pid or one of its descendants (`next dev` forks `next-server`); `/` renders the portfolio; the clone's `app/`, `consts/` and `public/` match the working tree; and the driver and Chrome are present. Run it first whenever a journey crashes or results look off. A FAIL line names the fix.

## Drive

`node $S/drive.mjs <journey> [--mobile] [--dark] [--headed]`

- Default viewport 1440×900 (desktop, `lg` layout). `--mobile` is 390×844 (below `md`: the hamburger shows, and the nav and layout toggle hide). `--dark` sets the OS color scheme. `--headed` shows the browser.
- Each context is fresh, so `localStorage` starts empty and the clipboard is permitted.
- Journeys live in `scripts/journeys/<name>.mjs` and export `default async (t) => {}` with `t = { page, ctx, baseURL, log, shot(label), check(cond, msg), until(fn, ok?, ms?) }`. `page.goto('/')` resolves against the instance.
- To prove something new, add a journey file and a feature doc (see `features/README.md`); don't bolt one-off scripts elsewhere.

Handles that are stable in this repo (prefer these, never coordinates):

| Target | Handle |
| --- | --- |
| Theme | `getByRole('button', { name: '테마 전환' })`; state `html[data-theme]` |
| Layout (≥1024px only) | buttons named `아티클 뷰` / `스플릿 뷰`; state `html[data-layout="article"]` |
| Mobile menu (<768px) | button `메뉴 열기` ⇄ `메뉴 닫기` (`aria-expanded`), panel `nav#mobile-menu` |
| Showcase switchers | `locator('#project-…').getByRole('tablist', { name })` → `tab` with `aria-selected` |
| Copy email | `main button` containing `@` (first = hero, last = footer) |

Timing rules (each of these has already produced a false failure here):

- `main` has `transition-all`, so widths animate for about 200ms.
- `html` has `scroll-behavior: smooth`.
- Copy feedback appears after an async clipboard write.
- For all three, assert through `t.until(...)`, never by reading once.
- A live locator filtered by text re-resolves when that text changes, so pin the element with `elementHandle()` first.

## Evidence

Each run writes `~/.cache/verify-portfolio/evidence/<timestamp>-<journey>[-mobile]/` containing numbered screenshots, `log.txt` (every PASS/FAIL line), and `result.json` (`passed`, `failures`, `crashed`, `consoleErrors`). The script prints the path on its last line. Report that path with the verdict.

Proof standards:

- Drive the user path: click the real buttons and links. Never set `data-theme`, `localStorage`, or React state directly to fake an outcome.
- Capture the action and the resulting state: attribute and computed style, plus a screenshot.
- Check side effects as well as visuals: the `localStorage` key written, the clipboard contents, the URL hash, survival across a reload.
- Treat a non-empty `consoleErrors` (hydration errors, for example) as a finding even when the checks pass.
- A feature with several entry points, such as the hero and footer copy buttons or the desktop nav and mobile menu, isn't proven by driving only one of them.

## Cleanup

`cleanup.sh` kills only the pid in `~/.cache/verify-portfolio/instance-3107.pid` and its descendants. It never kills by name, so the user's `:3000` server survives. It then deletes the clone and log. It never touches `evidence/`. Run it after every session, including failed iterations.

## Features

See `features/README.md` for the map and one doc per feature, each with its journey.
