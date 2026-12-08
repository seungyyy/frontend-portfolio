#!/usr/bin/env node
// Run one journey against the verify instance and write evidence.
// Usage: drive.mjs <journey> [--mobile] [--dark] [--headed]
//   journeys live in ./journeys/<journey>.mjs and export default async (t) => {}
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.VERIFY_ROOT || join(homedir(), '.cache/verify-portfolio');
const port = process.env.VERIFY_PORT || '3107';
const baseURL = `http://localhost:${port}`;
const require = createRequire(join(root, 'tools/package.json'));
const { chromium } = require('playwright-core');

const [name, ...flags] = process.argv.slice(2);
if (!name) { console.error('usage: drive.mjs <journey> [--mobile] [--dark] [--headed]'); process.exit(2); }
const mobile = flags.includes('--mobile');

const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const dir = join(root, 'evidence', `${stamp}-${name}${mobile ? '-mobile' : ''}`);
mkdirSync(dir, { recursive: true });

const lines = [];
const log = (m) => { lines.push(m); console.log(m); };
const failures = [];
let shotN = 0;

const browser = await chromium.launch({ channel: 'chrome', headless: !flags.includes('--headed') });
const ctx = await browser.newContext({
  baseURL,
  viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
  colorScheme: flags.includes('--dark') ? 'dark' : 'light',
  permissions: ['clipboard-read', 'clipboard-write'],
});
const page = await ctx.newPage();
const consoleErrors = [];
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const t = {
  page, ctx, baseURL, log,
  shot: async (label) => {
    const f = join(dir, `${String(++shotN).padStart(2, '0')}-${label}.png`);
    await page.screenshot({ path: f });
    log(`  shot ${f}`);
  },
  check: (cond, msg) => { log(`  ${cond ? 'PASS' : 'FAIL'} ${msg}`); if (!cond) failures.push(msg); },
  // Poll fn() until ok(value) or timeout; returns the last value. Use for anything behind a
  // CSS transition, smooth scroll, or async state update — never assert those instantly.
  until: async (fn, ok = Boolean, ms = 3000) => {
    const end = Date.now() + ms; let v;
    do { v = await fn(); if (ok(v)) return v; await page.waitForTimeout(100); } while (Date.now() < end);
    return v;
  },
};

const here = dirname(fileURLToPath(import.meta.url));
let crashed = null;
try {
  const journey = (await import(join(here, 'journeys', `${name}.mjs`))).default;
  log(`journey ${name} @ ${baseURL}${mobile ? ' (390x844)' : ' (1440x900)'}`);
  await journey(t);
} catch (e) {
  crashed = String(e?.stack || e);
  log(`CRASH ${crashed}`);
  await t.shot('crash').catch(() => {});
}
await browser.close();

const passed = !crashed && failures.length === 0;
if (consoleErrors.length) log(`console errors:\n  ${consoleErrors.join('\n  ')}`);
writeFileSync(join(dir, 'log.txt'), lines.join('\n') + '\n');
writeFileSync(join(dir, 'result.json'), JSON.stringify({ journey: name, mobile, passed, failures, crashed, consoleErrors }, null, 2));
console.log(`${passed ? 'PASSED' : 'FAILED'} evidence: ${dir}`);
process.exit(passed ? 0 : 1);
