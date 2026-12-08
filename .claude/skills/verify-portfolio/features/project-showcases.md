# Project showcase mockups

Interactive UI reconstructions inside each project article (`app/_components/showcase/*`), switched by a `SegmentedControl` (`role="tablist"`, tabs with `aria-selected`).

## Sub-features

- `#project-token`, tablist `시나리오`: 시나리오 1 shows MISMATCH with `11,000 TOKEN` in red. 시나리오 2 shows MATCHED. 시나리오 3 is a double-confirm modal whose text depends on the previous scenario (`+1,000 TOKEN` warning vs `일치합니다`). 취소 returns to the previous scenario, and `최종 확인 및 승인 완료` resets to 시나리오 1.
- `#project-sso`, tablist `인증 단계` (default step 2, "Middleware 검증"): step 3 shows the `로그인 페이지 (원래 경로 보존)` node.
- `#project-dx`, tablist `보기`: diagram, code wrapper comparison, and Jenkins/CI views.
- `#project-form`, tablist `보기`: onboarding flow vs Before/After code.
- `#project-playon`: a static screenshot plus an external link (no tablist).

## How to get to it (user POV)

Scroll to "Selected Projects". Each article has a framed mockup, with the switcher under its bottom edge.

## Driving it with playwright-core

`node $S/drive.mjs project-showcases`. Scope every query to the article (`locator('#project-token')`), because two articles both have a tablist named `보기`. Tabs: `.getByRole('tablist', { name }).getByRole('tab', { name: /regex/ })`. Proof: `aria-selected` and the visible text the scenario should produce. For the `보기` views, the frame's `innerText` must change.

## Gotchas

- Text such as `MISMATCH` or `TOKEN` amounts can appear elsewhere on the page (case-study prose), so always scope to the article.
- The token modal's text depends on the previous scenario. Drive 1→3 and 2→3 separately; 3 alone proves only one branch.
