// Interactive mockups inside each project article (#project-*), driven by their tablists.
export default async ({ page, shot, check }) => {
  await page.goto('/');
  const tab = (scope, list, name) =>
    page.locator(scope).getByRole('tablist', { name: list }).getByRole('tab', { name });
  const selected = async (t) => (await t.getAttribute('aria-selected')) === 'true';

  // Token admin: scenario switcher drives mismatch / verified / double-confirm modal.
  const token = page.locator('#project-token');
  await token.scrollIntoViewIfNeeded();
  check(await selected(tab('#project-token', '시나리오', /시나리오 1/)), 'token: 시나리오 1 selected by default');
  check(await token.getByText('MISMATCH').isVisible(), 'token: MISMATCH badge shown');
  check(await token.getByText('11,000 TOKEN').isVisible(), 'token: uploaded 11,000 TOKEN highlighted');
  await tab('#project-token', '시나리오', /시나리오 3/).click();
  check(await token.getByText('+1,000 TOKEN').isVisible(), 'token: modal after mismatch warns +1,000 TOKEN');
  await shot('token-modal-mismatch');
  await token.getByRole('button', { name: '취소' }).click();
  check(await selected(tab('#project-token', '시나리오', /시나리오 1/)), 'token: 취소 returns to 시나리오 1');
  await tab('#project-token', '시나리오', /시나리오 2/).click();
  check(await token.getByText('MATCHED').isVisible(), 'token: 시나리오 2 shows MATCHED');
  await tab('#project-token', '시나리오', /시나리오 3/).click();
  check(await token.getByText('일치합니다').isVisible(), 'token: modal after verified says 일치합니다');
  await token.getByRole('button', { name: '최종 확인 및 승인 완료' }).click();
  check(await selected(tab('#project-token', '시나리오', /시나리오 1/)), 'token: 승인 resets to 시나리오 1');

  // SSO: step switcher changes the flow nodes.
  await page.locator('#project-sso').scrollIntoViewIfNeeded();
  check(await selected(tab('#project-sso', '인증 단계', /Middleware/)), 'sso: step 2 selected by default');
  await tab('#project-sso', '인증 단계', /미인증/).click();
  check(await page.locator('#project-sso').getByText('로그인 페이지 (원래 경로 보존)').isVisible(), 'sso: step 3 shows login redirect node');
  await shot('sso-step3');

  // DX + developer console: each "보기" tablist swaps the panel body.
  for (const [scope, target] of [['#project-dx', /Jenkins/], ['#project-form', /Before \/ After/]]) {
    const frame = page.locator(scope).getByRole('tablist', { name: '보기' }).locator('xpath=ancestor::div[contains(@class,"rounded-2xl")][1]');
    const before = await frame.innerText();
    await tab(scope, '보기', target).click();
    check(await selected(tab(scope, '보기', target)), `${scope}: ${target} tab selected`);
    check((await frame.innerText()) !== before, `${scope}: panel content changed`);
    await shot(scope.slice(1));
  }
};
