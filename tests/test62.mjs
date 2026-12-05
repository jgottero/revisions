/* Physical description.

   The sixième's notebook: hair, eyes, blond, dark, short, long,
   straight, curly, young, old, bald, glasses and sunglasses, then five
   phrases that put them to work. This suite checks that the list is on
   the sixième's menu with its eighteen entries, that a question draws
   four different choices from it, that the phrases offer their traps
   ("hair long", "long hairs") and are offered among phrases, and that
   the dictation takes "blond" as well as "blonde". */
import { chromium } from 'playwright';
/* Where to find the browser, the pages and somewhere to drop the
   screenshots. The defaults are the ones tests/run.mjs sets up; every
   one of them can be pointed elsewhere from the environment. */
const BROWSER = process.env.CHROMIUM || undefined;   // undefined: the one Playwright brought
const SITE = process.env.SITE || 'http://localhost:8123';
const SHOTS = process.env.SHOTS || new URL('./shots/', import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: BROWSER });
const page = await browser.newPage({ viewport: { width: 420, height: 1000 } });
const errors = [];
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
page.on('console', m => {
  const text = m.text();
  if (m.type() === 'error' && !/CERT|favicon|fonts\.g|404/.test(text)) errors.push('CONSOLE ' + text);
});

await page.goto(SITE + '/index.html');
await page.evaluate(() => localStorage.clear());
await page.reload();
await page.waitForTimeout(700);
await page.evaluate(() => startAs(PROFILES.create('Léo', '6eme').id));
await page.waitForTimeout(300);

// ---- the list is on the sixième's menu, with the notebook's words ----
const menu = await page.evaluate(() =>
  Array.from(document.querySelectorAll('[data-lesson]')).map(b => b.dataset.lesson));
console.log('the sixième menu:', JSON.stringify(menu));
if (menu.indexOf('physical') === -1) errors.push('the list "physical" is not on the menu');

const words = await page.evaluate(() =>
  LESSONS.find(l => l.id === 'physical').words.map(w => w.fr + '=' + w.en[0]));
console.log('physical description:', JSON.stringify(words));
for (const pair of ['Cheveux=hair', 'Yeux=eyes', 'Blond=blond', 'Brun=dark', 'Court=short',
  'Long=long', 'Raide=straight', 'Bouclé=curly', 'Jeune=young', 'Âgé=old', 'Chauve=bald',
  'Lunettes=glasses', 'Lunettes de soleil=sunglasses',
  'Elle a les cheveux longs=she has long hair', 'Il a les cheveux bouclés=he has curly hair']) {
  if (words.indexOf(pair) === -1) errors.push('missing word ' + pair);
}
if (words.length !== 18) errors.push('the list should hold 18 entries, not ' + words.length);

// ---- every question offers four different choices, one of them right ----
const bad = await page.evaluate(() => {
  const pool = LESSONS.find(l => l.id === 'physical').words;
  const found = [];
  for (let i = 0; i < 200; i++) {
    pool.forEach(w => {
      for (const q of [buildForward(w, pool), buildReverse(w, pool)]) {
        if (new Set(q.options).size !== 4) found.push(w.fr + ': ' + JSON.stringify(q.options));
        if (!q.options.includes(q.answer)) found.push(w.fr + ': the answer is missing');
      }
    });
  }
  return [...new Set(found)];
});
if (bad.length) errors.push(...bad);

// ---- a phrase offers a trap, and only phrases as its wrong choices ----
const phrases = await page.evaluate(() => {
  const pool = LESSONS.find(l => l.id === 'physical').words;
  const long = pool.find(w => w.fr === 'Elle a les cheveux longs');
  let trapped = 0, lone = 0;
  for (let i = 0; i < 50; i++) {
    const q = buildForward(long, pool);
    if (q.options.some(o => o === 'she has hair long' || o === 'she has long hairs')) trapped++;
    if (q.options.some(o => o.split(' ').length < 4)) lone++;
  }
  return { trapped, lone };
});
console.log('"Elle a les cheveux longs":', JSON.stringify(phrases), '/ 50');
if (phrases.trapped < 50) errors.push('"Elle a les cheveux longs" does not always offer a trap');
if (phrases.lone) errors.push('"Elle a les cheveux longs" is offered among single words');

// ---- the dictation takes blond and blonde, which sound the same ----
await page.evaluate(() => { state.mode = 'spell'; startRound('physical'); });
await page.waitForTimeout(300);
const spelt = await page.evaluate(() => {
  const pool = LESSONS.find(l => l.id === 'physical').words;
  const check = (fr, typed) => pool.find(w => w.fr === fr).en.some(a => normalise(a) === normalise(typed));
  return {
    blond: check('Blond', 'blond'),
    blonde: check('Blond', 'Blonde'),
    sunglasses: check('Lunettes de soleil', 'sunglasses'),
    'sun glasses': check('Lunettes de soleil', 'sun glasses')
  };
});
console.log('spelt:', JSON.stringify(spelt));
if (!spelt.blond || !spelt.blonde) errors.push('"blond" or "blonde" is refused');
if (!spelt.sunglasses) errors.push('"sunglasses" is refused');
if (spelt['sun glasses']) errors.push('a split "sun glasses" is accepted');
await page.screenshot({ path: SHOTS + 'v62-physical.png', fullPage: true });

await browser.close();
if (errors.length) {
  console.log('BROKEN');
  errors.forEach(e => console.log('  ' + e));
  process.exit(1);
}
console.log('no errors');
