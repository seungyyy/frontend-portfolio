// Header "테마 전환" button flips <html data-theme>, persists to localStorage, survives reload.
export default async ({ page, shot, check }) => {
  await page.goto('/');
  const html = page.locator('html');
  const btn = page.getByRole('button', { name: '테마 전환' });
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  const start = await html.getAttribute('data-theme');
  check(start === 'light', `fresh visit with light OS scheme starts light (got ${start})`);
  check(await btn.getByText('Dark', { exact: true }).isVisible(), 'button offers "Dark" while light');
  const bgLight = await bg();
  await shot('light');

  await btn.click();
  check((await html.getAttribute('data-theme')) === 'dark', 'click sets data-theme=dark');
  check((await page.evaluate(() => localStorage.getItem('theme'))) === 'dark', 'localStorage theme=dark');
  const bgDark = await bg();
  check(bgDark !== bgLight, `body background changes (${bgLight} -> ${bgDark})`);
  check(await btn.getByText('Light', { exact: true }).isVisible(), 'button offers "Light" while dark');
  await shot('dark');

  await page.reload();
  check((await html.getAttribute('data-theme')) === 'dark', 'dark survives reload (pre-paint script)');
  await shot('dark-after-reload');

  await btn.click();
  check((await html.getAttribute('data-theme')) === 'light', 'second click returns to light');
};
