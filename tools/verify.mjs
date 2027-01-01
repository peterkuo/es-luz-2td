import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';
import { loadProfile } from './test-profile.mjs';

const require = createRequire(import.meta.url);
const { messages, detectLanguage } = require('../locales.js');
const {
  LAW_META,
  isLawReviewDue,
  fmtEuro,
  fmtKwhFromCenti,
  parseStrictInt,
  parseStrictDecimal,
  normalizeStateRuntime,
  evaluateRuntimeWithDrafts,
  computeBill2TD
} = require('../app.js');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('R219 test scope is versioned, linked and distinguishes draft from verified coverage', t => {
  const plan = loadProfile(process.cwd());
  assert.ok(!plan.reasons.includes('missing'), 'Restore tools/test-profile.json');
  assert.match(read('docs/HANDOFF.md'), /\]\(\.\.\/tools\/test-profile\.json\)/);
  if (plan.status !== 'planned') t.diagnostic('R219 scope pending. Structural verification only. Run test-profile.mjs --require-confirmed before delivery.');
});

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /<html\b[^>]*\blang="es"[^>]*\bdata-region="ES"/);
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('(A) class ES region UI: es + en locales, complete labels, safe fallback to en', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'es']);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], field);
  }
  assert.equal(detectLanguage(['es-ES']), 'es');
  assert.equal(detectLanguage(['es-MX']), 'es');
  assert.equal(detectLanguage(['fr-FR', 'es-ES']), 'en');
  assert.equal(detectLanguage(['zh-TW']), 'en');
  assert.equal(detectLanguage([], 'es-ES'), 'es');
  assert.equal(detectLanguage([], 'de-DE'), 'en');
});

test('Spain 2027 (+ 2026 historical) 2.0TD electricity bill statutory accuracy, IEE exclusion on meter, and split validation', () => {
  // 1. Default Hogar 4.60 kW / 300 kWh (30/25/45) under active 2027 rules
  const hogar = computeBill2TD({
    p1Kw: '4,60',
    p2Kw: '4,60',
    monthlyKwh: '300',
    puntaPct: '30',
    vallePct: '45',
    priceP1: '0,195',
    priceP2: '0,125',
    priceP3: '0,085'
  });
  assert.equal(hogar.ok, true);
  assert.equal(hogar.llanoPct, 25);
  assert.equal(hogar.potenciaP1Cents, 1148);
  assert.equal(hogar.potenciaP2Cents, 27);
  assert.equal(hogar.potenciaTotalCents, 1175);
  assert.equal(hogar.energiaTotalCents, 3841);
  assert.equal(hogar.ieeCents, 256);
  assert.equal(hogar.alquilerCents, 81);
  assert.equal(hogar.ivaCents, 1124);
  assert.equal(hogar.totalMonthlyCents, 6477);
  assert.equal(hogar.totalAnnualCents, 77724);
  assert.equal(hogar.effectiveGrossMilliEur, 216);
  assert.equal(hogar.pvpcEligible, true);
  assert.equal(hogar.ieeMinApplied, false);
  assert.equal(hogar.optPowerGrossAnnualCents, 4368);
  assert.equal(hogar.optShiftKwhCenti, 4500);
  assert.equal(hogar.optShiftGrossAnnualCents, 7548);
  assert.equal(hogar.optTotalAnnualCents, 11916);

  // 1b. Exact counterfactual reconciliation for BOTH power drop and load shift
  const dropped = computeBill2TD({ p1Kw: '3,45', p2Kw: '4,60', monthlyKwh: '300', puntaPct: '30', vallePct: '45' });
  assert.equal((hogar.totalMonthlyCents - dropped.totalMonthlyCents) * 12, hogar.optPowerGrossAnnualCents);
  const shifted = computeBill2TD({ p1Kw: '4,60', p2Kw: '4,60', monthlyKwh: '300', puntaPct: '15', vallePct: '60' });
  assert.equal((hogar.totalMonthlyCents - shifted.totalMonthlyCents) * 12, hogar.optShiftGrossAnnualCents);

  // 1c. Cross-10kW PVPC boundary counterfactual reconciliation (10.50 kW -> 9.35 kW = 2.88 EUR/yr in 2027)
  const at1050 = computeBill2TD({ p1Kw: '10,50', p2Kw: '4,60', monthlyKwh: '300', puntaPct: '30', vallePct: '45' });
  const at935 = computeBill2TD({ p1Kw: '9,35', p2Kw: '4,60', monthlyKwh: '300', puntaPct: '30', vallePct: '45' });
  assert.equal(at1050.optPowerGrossAnnualCents, 288);
  assert.equal((at1050.totalMonthlyCents - at935.totalMonthlyCents) * 12, at1050.optPowerGrossAnnualCents);

  // 1d. P2-02: 1 kWh shift display never shows "0 kWh" alongside non-zero savings
  const oneKwh = computeBill2TD({ monthlyKwh: '1' });
  assert.equal(oneKwh.optShiftKwhCenti, 15);
  assert.equal(fmtKwhFromCenti(oneKwh.optShiftKwhCenti, 'es'), '0,15');
  assert.equal(fmtKwhFromCenti(oneKwh.optShiftKwhCenti, 'en'), '0.15');
  assert.equal(oneKwh.optShiftGrossAnnualCents, 24);

  // 2. Dual-power EV (3.45 P1 / 7.30 P2 / 650 kWh)
  const ev = computeBill2TD({
    p1Kw: '3,45',
    p2Kw: '7,30',
    monthlyKwh: '650',
    puntaPct: '15',
    vallePct: '70',
    priceP1: '0,195',
    priceP2: '0,125',
    priceP3: '0,085'
  });
  assert.equal(ev.ok, true);
  assert.equal(ev.potenciaP1Cents, 861);
  assert.equal(ev.potenciaP2Cents, 42);
  assert.equal(ev.totalMonthlyCents, 10134);
  assert.equal(ev.effectiveGrossMilliEur, 156);

  // 3. Zero kWh guard
  const zeroKwh = computeBill2TD({ monthlyKwh: '0' });
  assert.equal(zeroKwh.ok, true);
  assert.equal(zeroKwh.hasConsumption, false);
  assert.equal(zeroKwh.effectiveGrossMilliEur, 0);
  assert.equal(zeroKwh.totalMonthlyCents, 1592);

  // 4. Zero kW + Zero kWh proves Alquiler (0.81 EUR) incurs 21% IVA (0.17 EUR) but NOT IEE (0.00 EUR)
  const meterOnly = computeBill2TD({ p1Kw: '0,00', p2Kw: '0,00', monthlyKwh: '0' });
  assert.equal(meterOnly.ok, true);
  assert.equal(meterOnly.ieeCents, 0);
  assert.equal(meterOnly.alquilerCents, 81);
  assert.equal(meterOnly.ivaCents, 17);
  assert.equal(meterOnly.totalMonthlyCents, 98);

  // 5. P1-01: puntaPct + vallePct > 100 preserves both fields untouched (NO silent clamping) and retracts
  const normOver = normalizeStateRuntime({ puntaPct: 80, vallePct: 45 });
  assert.equal(normOver.puntaPct, 80);
  assert.equal(normOver.vallePct, 45);
  const evalOver = evaluateRuntimeWithDrafts(normOver, {});
  assert.equal(evalOver.ok, false);
  assert.equal(evalOver.actionsAllowed, false);
  assert.equal(evalOver.reason, 'punta-plus-valle-gt-100');
  const badSplit = computeBill2TD({ puntaPct: '60', vallePct: '50' });
  assert.equal(badSplit.ok, false);
  assert.equal(badSplit.actionsAllowed, false);
  assert.equal(badSplit.reason, 'punta-plus-valle-gt-100');

  // 6. P1-02: Statutory residential IEE minimum 1 EUR/MWh (Ley 38/1992 art. 99.2)
  const ieeMin = computeBill2TD({ monthlyKwh: '5000', priceP1: '0,001', priceP2: '0,001', priceP3: '0,001' });
  assert.equal(ieeMin.ok, true);
  assert.equal(ieeMin.ieeMinApplied, true);
  assert.equal(ieeMin.ieeCents, 500);

  // 7. P1-03: RD 216/2014 <=10 kW PVPC cap omits 3.113 EUR/kW*yr margin above 10 kW
  const at10 = computeBill2TD({ p1Kw: '10,00', p2Kw: '4,60' });
  const over10 = computeBill2TD({ p1Kw: '10,01', p2Kw: '4,60' });
  assert.equal(at10.pvpcEligible, true);
  assert.equal(over10.pvpcEligible, false);
  assert.equal(at10.potenciaP1Cents, 2496);
  assert.equal(over10.potenciaP1Cents, 2242);

  // 8. Historical 2026 & RDL 7/2026 (22 Mar - 31 May 2026) boundary checks
  const base4kw = { p1Kw: '4,00', p2Kw: '4,00', monthlyKwh: '300', puntaPct: '25', vallePct: '25', priceP1: '0,200', priceP2: '0,150', priceP3: '0,100' };
  const histMar21 = computeBill2TD({ ...base4kw, evaluationDate: '2026-03-21' });
  assert.equal(histMar21.totalMonthlyCents, 7140);
  const histMar22 = computeBill2TD({ ...base4kw, evaluationDate: '2026-03-22' });
  assert.equal(histMar22.ieeMinApplied, true);
  assert.equal(histMar22.ieeCents, 30);
  assert.equal(histMar22.ivaCents, 565);
  assert.equal(histMar22.totalMonthlyCents, 6213);
  const histMay31Over10 = computeBill2TD({ ...base4kw, p1Kw: '11,00', evaluationDate: '2026-05-31' });
  assert.equal(histMay31Over10.ieeMinApplied, false);
  assert.equal(histMay31Over10.ieeCents, 35);
  assert.equal(histMay31Over10.ivaCents, 1500);
  assert.equal(histMay31Over10.totalMonthlyCents, 8645);
});

test('strict parsers & sign-after-rounding fmtEuro', () => {
  assert.equal(parseStrictInt('300').value, 300);
  for (const bad of ['', '-1', '300,5', '1.000', '5001']) {
    assert.equal(parseStrictInt(bad).ok, false, 'should reject ' + bad);
  }
  assert.equal(parseStrictDecimal('4,60', { digits: 2, min: 0, max: 1500 }).value, 460);
  assert.equal(parseStrictDecimal('0,195', { digits: 3, min: 0, max: 1500 }).value, 195);
  for (const bad of ['', '-1', '4,605', '1.234,56', '15,01']) {
    assert.equal(parseStrictDecimal(bad, { digits: 2, min: 0, max: 1500 }).ok, false, 'should reject ' + bad);
  }
  assert.equal(fmtEuro(-0.004, 'es'), '0,00\u00A0€');
  assert.equal(fmtEuro(-0.004, 'en'), '€0.00');
});

test('LAW_META statutory metadata and reviewDue boundary', () => {
  assert.equal(LAW_META.region, 'ES');
  assert.equal(LAW_META.taxYear, 2027);
  assert.equal(LAW_META.effectiveFrom, '2027-01-01');
  assert.equal(LAW_META.reviewDue, '2028-01-01');
  assert.equal(LAW_META.officialUrl, 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-27419');

  const dueDay = new Date('2028-01-01T00:00:00');
  assert.equal(isLawReviewDue(new Date(+dueDay - 1)), false);
  assert.equal(isLawReviewDue(dueDay), true);
  assert.equal(isLawReviewDue(new Date(+dueDay + 86400000)), true);
});

test('one portable file with same version and full license', () => {
  const html = read('offline.html');
  assert.equal(html, offlineHTML(), 'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  const release = read('version.js').trim().match(/^const RELEASE = '(v(?:\d{3}|[1-9]\d{3,}))';$/)?.[1];
  assert.ok(release, 'Unrecognized version.js');
  assert.ok(html.includes(read('version.js').trim()));
  const homeUrlRe = /^https:\/\/peterkuo\.github\.io\/webApps\/?$/;
  const feedbackUrlRe = /^https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?/;
  const staticHtml = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, m => m.slice(0, m.indexOf('>') + 1))
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  const badRefs = [];
  for (const m of staticHtml.matchAll(/<([a-zA-Z][\w:-]*)\b([^>]*)>/g)) {
    const tag = m[1].toLowerCase();
    for (const am of m[2].matchAll(/\b(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi)) {
      const val = (am[2] ?? am[3] ?? am[4] ?? '').trim();
      if (!val || val.startsWith('#') || val.startsWith('data:') || val.startsWith('blob:')) continue;
      if (tag === 'a' && am[1].toLowerCase() === 'href' && (homeUrlRe.test(val) || feedbackUrlRe.test(val))) continue;
      badRefs.push(`${tag}[${am[1]}=${val}]`);
    }
  }
  assert.deepEqual(badRefs, [], 'Unexpected external/local href or src in offline.html');
  assert.doesNotMatch(staticHtml, /google-site-verification/i);
  assert.doesNotMatch(html, /goatcounter/i);
  assert.match(html, /id="moreApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?app=[^"&]+&amp;lang=en"/);
  const indexHtml = read('index.html');
  const fbVerMatch = /https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?[^"'<>]*?(?:\?|&amp;|&)v=(v\d{3,})/.exec(indexHtml);
  if (fbVerMatch) assert.equal(fbVerMatch[1], release, 'feedback ?v= must match version.js (R142)');
  assert.match(indexHtml, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="moreApps"[\s\S]*?<\/dialog>/);
  assert.doesNotMatch(indexHtml.replace(/<dialog\b[\s\S]*?<\/dialog>/, ''), /id="moreApps"|https:\/\/peterkuo\.github\.io\/webApps\//);
  assert.doesNotMatch(read('style.css'), /@import\b|url\(/i);
  assert.match(indexHtml, /href="\.\/offline.html" download=/);
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), {
    document: {
      addEventListener(type, fn) { if (type === 'keydown') keydown = fn; },
      getElementById(id) { assert.equal(id, 'offline'); return { click() { calls++; } }; }
    }
  });
  for (const [ctrlKey, metaKey] of [[false, true], [true, false], [false, false]]) {
    keydown({ ctrlKey, metaKey, key: 's', cancelable: true, preventDefault() {} });
  }
  assert.equal(calls, 2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url), url);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('Help distinguishes browser and installed updates from fixed offline files', () => {
  const page = read('index.html');
  const file = read('offline.html');
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.match(page, /id="update"[\s\S]*?data-text="browserUpdates"[\s\S]*?id="offline"[\s\S]*?data-text="downloadHelp"/);
  assert.match(file, /data-text="fixedVersion"/);
  assert.doesNotMatch(file, /data-text="updates"|serviceWorker|location\.reload|id="offline"|id="update"|\bfetch\(/);
  for (const t of Object.values(messages)) {
    for (const key of ['checking', 'latest', 'updated', 'updateFailed', 'checkUpdate']) assert.ok(t[key]?.trim());
    assert.ok(t.updates.includes(t.checkUpdate) && t.downloadHelp.includes('HTML'));
    assert.ok(t.updates && t.browserUpdates && t.updates !== t.browserUpdates && t.fixedVersion.includes('HTML'));
  }
  assert.equal(messages.es.checkUpdate, 'Buscar e instalar actualizaciones');
  assert.equal(messages.en.checkUpdate, 'Check for updates and install');
  assert.match(page, /<dialog\b(?:(?!<\/dialog>)[\s\S])*id="update"/);
  assert.match(messages.es.fixedVersion, /no se actualiza automáticamente/);
  assert.match(messages.en.fixedVersion, /never updates itself/);
});

test('a download keeps the blank HTML for the displayed release', async () => {
  const file = read('offline.html');
  for (const match of [true, false]) {
    const link = { href: './offline.html' };
    const urls = [];
    runInNewContext(read('version.js') + '\n' + read('download.js'), {
      document: { getElementById: () => link, addEventListener() {} },
      installedMode: true, window: { caches: {} }, navigator: { serviceWorker: { ready: Promise.resolve({ scope: 'https://example.org/app/' }) } },
      caches: {
        match: async (url, options) => {
          assert.equal(options.cacheName, 'webapp:https://example.org/app/:manual');
          return new Response(match ? file : file.replace(read('version.js').trim(), "const RELEASE = 'other';"));
        }
      },
      URL: { createObjectURL(blob) { urls.push(blob); return 'blob:snapshot'; } }
    });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(link.href, match ? 'blob:snapshot' : './offline.html');
    if (match) assert.equal(await urls[0].text(), file);
  }
});

test('opening and worker replacement keep the installed release until a manual request', async () => {
  const events = {}, calls = [], replies = [];
  let online = 2, installed = 2;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const cache = {
    match: async () => version(installed),
    addAll: async requests => {
      calls.push('install');
      assert.ok(requests.length > 5);
      if (online === 4) throw Error('incomplete download');
      installed = online;
    }
  };
  const self = {
    registration: { scope: 'https://example.org/app/' },
    addEventListener(type, fn) { events[type] = fn; }, skipWaiting() {}, clients: { claim() {} }
  };
  runInNewContext(read('sw.js'), {
    self, Request: class {},
    caches: { open: async () => cache, keys: async () => ['webapp:https://example.org/other/:manual'] },
    fetch: async url => { calls.push(url); return version(online); }
  });
  let ready;
  const event = { waitUntil(p) { ready = p; }, ports: [{ postMessage: n => replies.push(n) }] };
  for (const stage of ['install', 'activate']) {
    events[stage](event);
    await ready;
  }
  assert.deepEqual(calls, []);
  for (online of [2, 3, 4]) {
    events.message({ ...event, data: 'check-and-update' });
    await ready;
  }
  assert.deepEqual(calls, ['./version.js', './version.js', 'install', './version.js', 'install']);
  assert.deepEqual(replies, [2, 3, null]);
  assert.equal(installed, 3);
});

test('only a click checks for updates and work in progress prevents a reload', async () => {
  for (const [guard, expected] of [[undefined, 0], [() => true, 1], [() => false, 0], [() => { throw Error('busy'); }, 0]]) {
    let checks = 0, reloads = 0;
    const hint = { dataset: { text: 'browserUpdates' } };
    const elements = { update: {}, updateStatus: { dataset: {} }, language: { addEventListener() {} } };
    const document = {
      documentElement: { lang: 'en' }, visibilityState: 'visible',
      getElementById: id => elements[id], querySelector: q => q === '[data-text="browserUpdates"]' ? hint : q === 'dialog' ? { open: true } : null
    };
    const active = {
      postMessage(message, [port]) {
        assert.equal(message, 'check-and-update');
        checks++;
        port.postMessage(10);
      }
    };
    const navigator = { standalone: true, serviceWorker: { controller: active, register: async () => ({}), ready: Promise.resolve({ active }) } };
    runInNewContext(read('site.js'), {
      document, navigator, messages, RELEASE: 'v009', webAppCanReload: guard,
      matchLanguage: () => null, URLSearchParams, MessageChannel, setTimeout, clearTimeout,
      location: { protocol: 'https:', search: '', reload: () => reloads++ }
    });
    assert.equal(hint.dataset.text, 'updates');
    assert.equal(hint.textContent, messages.en.updates);
    assert.equal(checks, 0);
    await elements.update.onclick();
    assert.equal(checks, 1);
    assert.equal(reloads, expected);
    assert.equal(elements.updateStatus.textContent, messages.en.updated);
  }
});

test('reserve extra space below the top inset', () => {
  assert.match(read('index.html'), /viewport-fit=cover/);
  const css = read('style.css');
  assert.match(css, /calc\(env\(safe-area-inset-top,\s*0px\) \+ var\(--top-gap\)\)/);
  assert.match(css, /--top-gap:\s*[1-9]\d*px/);
});

test('localized public directory names (all 18 languages)', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  validateDirectoryNames(names, 'es-luz-2td');
});

test('browser launches advance independently from installed windows, including offline retries', async () => {
  const scope = 'https://example.org/app/';
  const events = {}, state = { manual: 1, browser: 1 };
  let online = 2, checks = 0, broken = false;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const mode = key => key.split(':').at(-1);
  const caches = {
    open: async key => ({
      match: async () => version(state[mode(key)]),
      addAll: async () => { if (broken) throw Error('offline'); state[mode(key)] = online; }
    }),
    match: async (file, { cacheName }) => new Response('<head></head><script src="./app.js"></script>' + state[mode(cacheName)])
  };
  const self = { registration: { scope }, addEventListener(k, fn) { events[k] = fn; } };
  runInNewContext(read('sw.js'), {
    self, caches, Request: class {}, Response, URL, setTimeout, clearTimeout,
    fetch: async () => { checks++; return version(online); }
  });
  async function open(search) {
    let result;
    events.fetch({ request: { url: scope + search, mode: 'navigate', method: 'GET' }, respondWith(p) { result = p; } });
    return (await result).text();
  }
  assert.match(await open('?lang=es'), /navigator.standalone/);
  assert.match(await open('?__launch=installed'), /__assets=installed.*1$/);
  assert.equal(checks, 0);
  assert.match(await open('?__launch=browser'), /__assets=browser.*2$/);
  assert.equal(checks, 1);
  online = 3; broken = true;
  assert.match(await open('?__launch=browser'), /__assets=browser.*2$/);
  assert.equal(checks, 2);
  broken = false;
  assert.match(await open('?__launch=installed'), /__assets=installed.*1$/);
  assert.equal(checks, 2);
  assert.match(await open('?__launch=browser'), /__assets=browser.*3$/);
  assert.deepEqual(state, { manual: 1, browser: 3 });
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/es-luz-2td/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location: new URL(url), navigator: { onLine: online }, window: { self, top: frame ? {} : self },
      document, fetch: (u, options) => { hits.push([new URL(u), options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length, 0);
    document.visibilityState = 'visible';
    for (let i = 0; i < 2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=es&room=private#private', 'index.html']) {
    const hits = simulate(entry + suffix);
    assert.equal(hits.length, 1);
    const [[u, options]] = hits;
    assert.equal(u.origin + u.pathname, 'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()], ['p', 't', 'rnd']);
    assert.equal(u.searchParams.get('p'), '/es-luz-2td/');
    assert.equal(u.searchParams.get('t'), 'es-luz-2td');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'origin');
  }
  for (const addr of ['file:///es-luz-2td/index.html', 'http://localhost/es-luz-2td/',
    'https://example.org/es-luz-2td/', entry + 'other.html', entry + 'offline.html', entry + 'nested/']) {
    assert.equal(simulate(addr).length, 0);
  }
  assert.equal(simulate(entry, false).length, 0);
  assert.equal(simulate(entry, true, true).length, 0);
});

test('history stays on demand, separate from offline files and automatic upgrades', () => {
  const page = read('index.html'), worker = read('sw.js');
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="versions"[\s\S]*?<\/dialog>/);
  assert.match(page, /src="\.\/versions\.js"/);
  assert.ok(worker.includes("'./versions.js'"));
  assert.doesNotMatch(worker, /\.\/history\//);
  assert.doesNotMatch(read('offline.html'), /id="versions"|\.\/history\/|src="\.\/versions\.js"/);
  for (const t of Object.values(messages)) {
    for (const key of ['pastTitle', 'pastCurrent', 'pastHint', 'openPast', 'savePast', 'pastAll',
      'pastLoading', 'pastEmpty', 'pastUnavailable']) assert.ok(t[key]?.trim(), key);
  }
});

test('archive index is complete, newest first, with isolated, fixed, licensed copies', () => {
  const rows = JSON.parse(read('history/index.json'));
  const blocked = JSON.parse(read('tools/blocked-versions.json'));
  assert.ok(Array.isArray(rows) && Array.isArray(blocked));
  const files = ['index.json'];
  let previous = Infinity;
  for (const version of blocked) assert.match(version, /^v\d{3,}$/);
  for (const { version, date, commit } of rows) {
    assert.match(version, /^v\d{3,}$/);
    assert.ok(!blocked.includes(version), version + ' is blocked');
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(commit, /^[0-9a-f]{40}$/);
    const number = Number(version.slice(1));
    assert.ok(number > 0 && number < previous);
    previous = number;
    const file = version + '.html';
    files.push(file);
    const html = read('history/' + file);
    assert.ok(html.includes("const RELEASE = '" + version + "';"));
    assert.match(html, /Content-Security-Policy.*default-src 'none'/);
    assert.match(html, /MIT License/);
    assert.doesNotMatch(html, /serviceWorker|goatcounter|sessionStorage|\bfetch\s*\(/i);
    for (const call of html.matchAll(/(?:localStorage\.\w+|indexedDB\.open)\((.*)/g)) {
      assert.ok(call[1].startsWith("'archive:es-luz-2td:" + version + ":' + "), file);
    }
  }
  assert.deepEqual(readdirSync('history').sort(), files.sort());
});

test('archive builder refuses networked, unlicensed or unsupported storage copies', () => {
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html, version, license), /Content-Security-Policy/);
  assert.throws(() => fixedHTML(html.replace('</body>', '<script>fetch(url)</script></body>'), version, license));
  assert.throws(() => fixedHTML(html, version, ''));
  assert.throws(() => fixedHTML(html.replace('</body>', '<script>localStorage.clear()</script></body>'), version, license));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const tag of read('index.html').replace(/<!--[\s\S]*?-->/g, '').matchAll(/<script\b[^>]*>/gi)) {
    const src = /\ssrc\s*=\s*(?:"([^"]+)"|'([^']*)'|([^\s>]+))/i.exec(tag[0]);
    if (!src) continue;
    const url = src[1] || src[2] || src[3];
    if (/^(?:https?:|data:|\/\/)/i.test(url)) continue;
    const rel = decodeURIComponent(url.split(/[?#]/)[0]).replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel) && existsSync(rel), 'Missing or blocked local script: ' + rel);
  }
  for (const f of files) {
    if (f === './') continue;
    const rel = f.split(/[?#]/)[0].replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});
