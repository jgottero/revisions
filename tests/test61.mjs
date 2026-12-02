/* Possessive determiners.

   The sixième's notebook: my, your, his, her, its, our, your, their,
   then the rule put to work in phrases ("Son fils, le fils de Marie" is
   "her son"). This suite checks that the list is on the sixième's menu,
   that every question offers four different choices with one right,
   that the two "your" never stand against each other, that a phrase is
   offered the other owner as a trap, and that a lone word is never
   offered among phrases (nor a phrase among lone words). */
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

// ---- the list is on the sixième's menu, with the notebook's table ----
const menu = await page.evaluate(() =>
  Array.from(document.querySelectorAll('[data-lesson]')).map(b => b.dataset.lesson));
if (menu.indexOf('possessives') === -1) errors.push('the list "possessives" is not on the menu');

const words = await page.evaluate(() =>
  LESSONS.find(l => l.id === 'possessives').words.map(w => w.fr + '=' + w.en[0]));
console.log('possessives:', JSON.stringify(words));
for (const pair of ['Mon, ma, mes=my', 'Ton, ta, tes=your', 'Son, sa, ses (à un garçon)=his',
  'Son, sa, ses (à une fille)=her', 'Son, sa, ses (à une chose ou un animal)=its',
  'Notre, nos=our', 'Votre, vos=your', 'Leur, leurs=their',
  'Son fils (le fils de Marie)=her son', 'Sa fille (la fille de Paul)=his daughter']) {
  if (words.indexOf(pair) === -1) errors.push('missing word ' + pair);
}

// ---- four different choices, one right, none of the same length mixed ----
const bad = await page.evaluate(() => {
  const pool = LESSONS.find(l => l.id === 'possessives').words;
  const found = [];
  const length = t => t.split(' ').length;
  for (let i = 0; i < 200; i++) {
    pool.forEach(w => {
      const f = buildForward(w, pool);
      const r = buildReverse(w, pool);
      for (const q of [f, r]) {
        if (new Set(q.options).size !== 4) found.push(w.fr + ': ' + JSON.stringify(q.options));
        if (!q.options.includes(q.answer)) found.push(w.fr + ': the answer is missing');
      }
      if (f.options.some(o => length(o) !== length(f.answer)))
        found.push(w.fr + ': choices of mixed lengths ' + JSON.stringify(f.options));
      // A second "your" among the French choices would be right as well.
      if (r.prompt === 'your' && r.options.filter(o => /^(Ton|Votre)/.test(o)).length !== 1)
        found.push('"your" offers both Ton and Votre: ' + JSON.stringify(r.options));
    });
  }
  return [...new Set(found)].slice(0, 10);
});
if (bad.length) errors.push(...bad);

// ---- Marie's son is "her son", and "his son" is among the choices ----
const trapped = await page.evaluate(() => {
  const pool = LESSONS.find(l => l.id === 'possessives').words;
  const son = pool.find(w => w.fr.startsWith('Son fils'));
  let seen = 0;
  for (let i = 0; i < 50; i++) if (buildForward(son, pool).options.includes('his son')) seen++;
  return seen;
});
console.log('"Son fils (le fils de Marie)" offering "his son":', trapped, '/ 50');
if (trapped < 50) errors.push('"his son" is not always offered against "her son"');

await page.evaluate(() => { state.mode = 'mcq'; startRound('possessives'); });
await page.waitForTimeout(300);
await page.screenshot({ path: SHOTS + 'v61-possessives.png', fullPage: true });

await browser.close();
if (errors.length) {
  console.log('BROKEN');
  errors.forEach(e => console.log('  ' + e));
  process.exit(1);
}
console.log('no errors');
