// Desktop-only (lg ≥ 1024px) 아티클 뷰 / 스플릿 뷰 switch: <html data-layout>, main width, persistence.
// main has transition-all, so widths are polled until they settle.
export default async ({ page, shot, check, until }) => {
  await page.goto('/');
  const html = page.locator('html');
  const width = () => page.evaluate(() => getComputedStyle(document.querySelector('main')).maxWidth);
  const settlesAt = (px) => until(width, (w) => w === px);

  check((await html.getAttribute('data-layout')) === null, 'default is split (no data-layout)');
  const splitW = await width();
  check(splitW === '1152px', `split main max-width is 6xl (got ${splitW})`);
  await shot('split');

  await page.getByRole('button', { name: '아티클 뷰' }).click();
  check((await html.getAttribute('data-layout')) === 'article', 'click 아티클 뷰 sets data-layout=article');
  const articleW = await settlesAt('820px');
  check(articleW === '820px', `article main max-width settles at 820px (got ${articleW})`);
  check((await page.evaluate(() => localStorage.getItem('layout'))) === 'article', 'localStorage layout=article');
  await shot('article');

  await page.reload();
  check((await html.getAttribute('data-layout')) === 'article', 'article survives reload');
  check((await width()) === '820px', 'article width applied on first paint after reload');

  await page.getByRole('button', { name: '스플릿 뷰' }).click();
  check((await html.getAttribute('data-layout')) === null, 'click 스플릿 뷰 removes data-layout');
  check((await settlesAt('1152px')) === '1152px', 'main settles back at 1152px');
  await shot('split-again');
};
