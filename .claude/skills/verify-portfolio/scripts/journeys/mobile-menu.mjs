// Hamburger menu below md (768px). Run with --mobile.
export default async ({ page, shot, check, until }) => {
  const width = page.viewportSize().width;
  if (width >= 768) throw new Error(`mobile-menu needs --mobile (viewport ${width}px hides the button)`);
  await page.goto('/');
  const open = page.getByRole('button', { name: '메뉴 열기' });
  const menu = page.locator('nav#mobile-menu');

  check((await open.getAttribute('aria-expanded')) === 'false', 'closed: aria-expanded=false');
  await open.click();
  const close = page.getByRole('button', { name: '메뉴 닫기' });
  check(await menu.isVisible(), 'menu opens');
  check((await close.getAttribute('aria-expanded')) === 'true', 'open: aria-expanded=true, label 메뉴 닫기');
  await shot('open');

  await menu.getByRole('link', { name: 'Experience' }).click();
  await page.waitForFunction(() => location.hash === '#experience');
  check(!(await menu.isVisible()), 'link click closes the menu');
  // Smooth scroll: poll until the section reaches its offset = html scroll-padding-top +
  // section scroll-margin-top (currently 80 + 0 = 80px; see features/mobile-menu.md Gotchas).
  const [top, expected] = await until(
    () => page.evaluate(() => {
      const el = document.getElementById('experience');
      return [el.getBoundingClientRect().top, parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + parseFloat(getComputedStyle(el).scrollMarginTop)];
    }),
    ([t, e]) => Math.abs(t - e) <= 2,
    5000,
  );
  check(Math.abs(top - expected) <= 2, `#experience lands at its scroll offset (top ${Math.round(top)}px, expected ${expected}px)`);
  await shot('after-link');

  await page.getByRole('button', { name: '메뉴 열기' }).click();
  await page.keyboard.press('Escape');
  check(!(await menu.isVisible()), 'Escape closes the menu');
};
