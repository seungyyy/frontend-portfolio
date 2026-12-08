# Copy email

Two buttons that copy the profile email to the clipboard (`app/_components/copy-email-button.tsx`): the hero pill (`variant="pill"`) and the footer text link (`variant="link"`).

## Sub-features

- Hero pill: shows the email and a copy icon. After a click it shows a green "✓ 복사됨" for about 1.8s, then reverts.
- Footer link: the email text itself is replaced by "복사됨 ✓" for about 1.8s.
- If the clipboard write is rejected, nothing changes, with no false "copied" state.

## How to get to it (user POV)

The hero, under the intro paragraph (first pill). The footer, at the bottom of the page under Skills.

## Driving it with playwright-core

`node $S/drive.mjs copy-email`. Handles: `locator('main button').filter({ hasText: '@' })`, where first is the hero and last is the footer. The context grants `clipboard-read`/`clipboard-write`. The journey writes a sentinel before each click and then reads `navigator.clipboard.readText()`, so a stale clipboard can't pass.

## Gotchas

- The footer button's text changes to "복사됨 ✓" when clicked, so it stops matching `hasText: '@'`, and a live locator silently re-resolves to the hero. Pin it with `elementHandle()` before clicking.
- Feedback lands after an async clipboard promise, so poll with `t.until`.
- The rejected-clipboard path isn't driven. To cover it, use a context without clipboard permissions and assert that no "복사됨" appears.
