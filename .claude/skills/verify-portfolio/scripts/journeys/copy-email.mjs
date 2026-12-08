// Hero pill + footer link copy the profile email to the clipboard and show a transient "복사됨".
// Copy is async (clipboard promise, then setState), so feedback is polled, not read instantly.
export default async ({ page, shot, check, until }) => {
  await page.goto('/');
  const buttons = page.locator('main button').filter({ hasText: '@' });
  const hero = buttons.first();
  const email = (await hero.innerText()).trim();
  check(/^\S+@\S+$/.test(email), `hero button shows an email (${email})`);
  const clip = () => page.evaluate(() => navigator.clipboard.readText());

  await page.evaluate(() => navigator.clipboard.writeText('sentinel'));
  await hero.click();
  check((await until(clip, (v) => v === email)) === email, 'clipboard holds the email');
  check(await until(() => hero.getByText('복사됨').isVisible()), 'hero shows 복사됨');
  await shot('hero-copied');
  check(await until(async () => !(await hero.getByText('복사됨').isVisible())), '복사됨 clears after ~1.8s');

  // Pin the element: once its text becomes "복사됨 ✓" it no longer matches hasText '@',
  // and a live locator would silently re-resolve to the hero button.
  const footer = await buttons.last().elementHandle();
  await footer.scrollIntoViewIfNeeded();
  await page.evaluate(() => navigator.clipboard.writeText('sentinel'));
  await footer.click();
  check(await until(async () => (await footer.innerText()).includes('복사됨 ✓')), 'footer link shows 복사됨 ✓');
  check((await until(clip, (v) => v === email)) === email, 'footer copy fills the clipboard');
  await shot('footer-copied');
};
