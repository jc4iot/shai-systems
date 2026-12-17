import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { categories, articles } from './content.mjs';
import { englishCategories, englishArticles } from './content-en.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const strip = value => String(value).replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

check(categories.length === 6, `Expected 6 categories, found ${categories.length}`);
check(articles.length === 15, `Expected 15 Hebrew guides, found ${articles.length}`);
check(englishCategories.length === 6, `Expected 6 English categories, found ${englishCategories.length}`);
check(englishArticles.length === 15, `Expected 15 English guides, found ${englishArticles.length}`);

const generated = [
  'knowledge/index.html',
  'en/knowledge/index.html',
  ...categories.map(item => `knowledge/${item.path}/index.html`),
  ...englishCategories.map(item => `en/knowledge/${item.path}/index.html`),
  ...articles.map(item => `knowledge/${item.path}/index.html`),
  ...englishArticles.map(item => `${item.path}/index.html`),
];

const titles = new Set();
const descriptions = new Set();
for (const relative of generated) {
  const file = path.join(root, relative);
  check(fs.existsSync(file), `Missing generated page: ${relative}`);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/s)?.[1];
  check((html.match(/<h1[ >]/g) || []).length === 1, `Expected one H1: ${relative}`);
  check(Boolean(title), `Missing title: ${relative}`);
  check(Boolean(description), `Missing meta description: ${relative}`);
  check(/<link rel="canonical" href="https:\/\/shai-systems\.com\//.test(html), `Missing canonical: ${relative}`);
  check(/application\/ld\+json/.test(html), `Missing structured data: ${relative}`);
  check(/class="breadcrumbs/.test(html), `Missing breadcrumbs: ${relative}`);
  check(/class="knowledge-phone" href="tel:0549019815" aria-label="(התקשרו לשי מערכות|Call Shai Smart Systems)"/.test(html), `Missing accessible phone icon: ${relative}`);
  check(!/>054-9019815</.test(html), `Visible phone number remains: ${relative}`);
  if (relative.startsWith('en/knowledge/')) check(html.includes('<html lang="en" dir="ltr">'), `English page must use lang=en and LTR: ${relative}`);
  if (title) { check(!titles.has(title), `Duplicate title: ${title}`); titles.add(title); }
  if (description) { check(!descriptions.has(description), `Duplicate description: ${description}`); descriptions.add(description); }
  for (const href of html.matchAll(/href="([^"]+)"/g)) {
    const url = href[1];
    if (!url.startsWith('/') || url.startsWith('//') || url.startsWith('/#')) continue;
    const clean = url.split(/[?#]/)[0];
    if (!clean || /\.(css|js|png|jpg|jpeg|webp|svg|ico|pdf)$/i.test(clean)) continue;
    const target = path.join(root, clean.replace(/^\//, ''), clean.endsWith('/') ? 'index.html' : '');
    check(fs.existsSync(target), `Broken internal link in ${relative}: ${url}`);
  }
}

const knowledgeHome = fs.readFileSync(path.join(root, 'knowledge/index.html'), 'utf8');
const englishKnowledgeHome = fs.readFileSync(path.join(root, 'en/knowledge/index.html'), 'utf8');
check(knowledgeHome.indexOf('data-topic-picker') > knowledgeHome.indexOf('<h1>'), 'Topic picker must follow the page H1');
check(knowledgeHome.indexOf('data-topic-picker') < knowledgeHome.indexOf('knowledge-hero__lead'), 'Topic picker must precede the supporting hero copy');
check(knowledgeHome.indexOf('data-topic-picker') < knowledgeHome.indexOf('knowledge-category-grid'), 'Topic picker must precede category navigation');
check(knowledgeHome.indexOf('knowledge-category-grid') < knowledgeHome.indexOf('id="journeys-title"'), 'Categories must appear before journey stages');
for (const phrase of ['חיפוש מקומי באתר', 'החיפוש פועל בדפדפן', 'כתבו את השאלה', 'עיון לפי מערכת', 'שלושה מסלולים לאותם מדריכים']) {
  check(!knowledgeHome.includes(phrase), `Removed microcopy is still visible: ${phrase}`);
}
check((knowledgeHome.match(/איזה תחום עניין אותך\?/g) || []).length === 1, 'Topic question must appear exactly once');
check(knowledgeHome.includes('aria-label="תחומי מרכז הידע"'), 'Category section must keep an accessible name');
check(knowledgeHome.includes('באיזה שלב אתם?'), 'Missing approved journey heading');
check(knowledgeHome.includes('פרויקט עיצוב פנים'), 'Missing interior-design audience cue');
check(!knowledgeHome.includes('knowledge-planning-link'), 'Standalone planning link remains in the hero');
check(knowledgeHome.includes('href="/knowledge/before-closing-walls/"') && knowledgeHome.includes('data-journeys="בנייה ושיפוץ"'), 'Planning guide must remain in the guide list and building journey');
check(knowledgeHome.includes('placeholder="בחרו תחום או התחילו להקליד"'), 'Missing concise topic-picker placeholder');
check(!knowledgeHome.includes('אפשר לבחור מתוך ששת התחומים.'), 'Redundant initial picker hint remains');
check(knowledgeHome.includes('data-guide-title') && knowledgeHome.includes('data-guide-reset hidden'), 'Missing journey title/reset controls');
check(!knowledgeHome.includes('knowledge-card__link') && !knowledgeHome.includes('>לקריאה</a>'), 'Guide cards still contain a duplicate reading link');
check(/<a class="knowledge-card" href="\/knowledge\/[^"]+\/"/.test(knowledgeHome), 'Guide card is not a single link target');
check(knowledgeHome.includes('role="combobox"') && knowledgeHome.includes('role="listbox"'), 'Missing accessible topic picker roles');
check(!knowledgeHome.includes('data-knowledge-search') && !knowledgeHome.includes('search-index.json'), 'Article search remains on the knowledge home');
check(!/[←→—–]/.test(strip(knowledgeHome)), 'Decorative arrow or long dash remains on knowledge home');
check(englishKnowledgeHome.includes('lang="en" dir="ltr"'), 'English knowledge home must use LTR');
check(englishKnowledgeHome.includes('href="/knowledge/"') && knowledgeHome.includes('href="/en/knowledge/"'), 'Knowledge home language links must be reciprocal');
check(englishKnowledgeHome.includes('What do you need help with?'), 'Missing English topic picker');
check(englishKnowledgeHome.includes('Where are you in the process?'), 'Missing English journey heading');
check(!englishKnowledgeHome.includes('Which area are you interested in?'), 'Old English topic-picker copy remains');
check((englishKnowledgeHome.match(/<b>View guides<\/b>/g) || []).length === 6, 'English category cards must use the concise View guides label');
check(/service-footer[\s\S]*href="\/en\/knowledge\/"[\s\S]*Knowledge centre/.test(englishKnowledgeHome), 'English knowledge footer must link to the English index');

for (const article of [...articles, ...englishArticles]) {
  check(Boolean(article.standaloneQuestion), `Missing standalone question: ${article.id}`);
  check(strip(article.body).includes(strip(article.standaloneAnswer)), `Standalone answer is not present verbatim in body: ${article.id}`);
  check(Boolean(article.summary) && Boolean(article.meta), `Missing summary/meta: ${article.id}`);
}

const englishByKey = new Map(englishArticles.map(article => [article.translationKey, article]));
const abroadGuide = englishByKey.get('alarms-home-israel');
check(abroadGuide.body.includes('working way to send the alert') && abroadGuide.body.includes('The right person receives it.'), 'English abroad-alert guide must explain delivery and recipient settings in plain language');
check(!`${abroadGuide.summary} ${abroadGuide.body}`.includes('working communication path'), 'Old alarm jargon remains in the English guide');
const existingCameraGuide = englishByKey.get('cameras-existing-home');
check(existingCameraGuide.body.includes('existing conduit') && existingCameraGuide.body.includes('drilling or surface trunking') && existingCameraGuide.body.includes('cannot show whether a conduit is clear'), 'English finished-home camera guide lost a key condition or photo limitation');
const shabbatIntercomGuide = englishByKey.get('intercom-private-gate');
check(shabbatIntercomGuide.body.includes('depends on the gate, the lock and the intercom system') && shabbatIntercomGuide.body.includes('not a halachic ruling'), 'English Shabbat intercom guide lost a technical condition or disclaimer');
check(!/[—–]/.test(englishArticles.map(article => `${article.title} ${article.meta} ${article.summary} ${article.body} ${article.cta}`).join(' ')), 'Long dash remains in English knowledge copy');

for (const article of articles) {
  const english = englishArticles.find(item => item.translationKey === article.id);
  check(Boolean(english), `Missing English pair: ${article.id}`);
  if (!english) continue;
  const heHtml = fs.readFileSync(path.join(root, 'knowledge', article.path, 'index.html'), 'utf8');
  const enHtml = fs.readFileSync(path.join(root, english.path, 'index.html'), 'utf8');
  check(heHtml.includes(`hreflang="en" href="https://shai-systems.com/${english.path}/"`), `Missing English hreflang: ${article.id}`);
  check(enHtml.includes(`hreflang="he-IL" href="https://shai-systems.com/knowledge/${article.path}/"`), `Missing Hebrew hreflang: ${english.id}`);
}

const hebrewHome = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const englishHome = fs.readFileSync(path.join(root, 'en/index.html'), 'utf8');
check(hebrewHome.includes('class="hero__knowledge-link" href="/knowledge/"'), 'Hebrew home is missing a first-screen knowledge link');
check(englishHome.includes('class="hero__knowledge-link" href="/en/knowledge/"'), 'English home is missing a first-screen knowledge link');
check(englishHome.includes('id="en-hamburger"') && englishHome.includes('id="en-mobile-nav"'), 'English home is missing the mobile menu');
for (const place of ['גוש דן', 'חיפה', 'כפר שמריהו', 'הרצליה', 'פתח תקווה', 'קיסריה', 'Gush Dan', 'Haifa', 'Kfar Shmaryahu', 'Herzliya', 'Petah Tikva', 'Caesarea']) {
  check(!hebrewHome.includes(place), `Project location remains in home gallery copy: ${place}`);
}

const script = fs.readFileSync(path.join(root, 'knowledge/knowledge.js'), 'utf8');
check(script.includes('history.pushState') && script.includes("addEventListener('popstate'"), 'Topic picker must integrate with browser Back history');
check(script.includes('close(() => location.assign(destination))'), 'Topic selection must consume picker history before navigation');
const sandbox = { document: { addEventListener() {} }, console };
vm.createContext(sandbox);
vm.runInContext(`${script}\n;globalThis.__Knowledge = Knowledge;`, sandbox);
const topicOptions = [...knowledgeHome.matchAll(/<a id="topic-[^"]+" role="option" href="([^"]+)" data-topic-aliases="([^"]+)">([^<]+)<\/a>/g)].map(([, href, aliases, label]) => ({ href, aliases, label }));
check(topicOptions.length === 6, `Expected 6 topic options, found ${topicOptions.length}`);
const topicsFor = query => topicOptions.filter(option => sandbox.__Knowledge.topicMatches(option.label, option.aliases, query)).map(option => option.href);
for (const [query, expected] of [
  ['עזקה', ['/knowledge/alarms/']],
  ['אזעקה', ['/knowledge/alarms/']],
  ['כמה עולה אזעקה', ['/knowledge/alarms/']],
  ['מצלמות', ['/knowledge/cameras/']],
  ['אודיו', ['/knowledge/audio/']],
  ['מתכון לעוגה', []],
]) check(JSON.stringify(topicsFor(query)) === JSON.stringify(expected), `Topic mismatch for "${query}": got ${topicsFor(query)}, expected ${expected}`);
const englishTopicOptions = [...englishKnowledgeHome.matchAll(/<a id="topic-[^"]+" role="option" href="([^"]+)" data-topic-aliases="([^"]+)">([^<]+)<\/a>/g)].map(([, href, aliases, label]) => ({ href, aliases, label }));
const englishTopicsFor = query => englishTopicOptions.filter(option => sandbox.__Knowledge.topicMatches(option.label, option.aliases, query)).map(option => option.href);
check(JSON.stringify(englishTopicsFor('alarm price')) === JSON.stringify(['/en/knowledge/alarms/']), 'English alarm topic must not route to cameras');
check(!fs.existsSync(path.join(root, 'knowledge/search-index.json')), 'Obsolete article search index still exists');

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
for (const relative of generated) {
  const url = relative.replace(/index\.html$/, '').replace(/\\/g, '/');
  check(sitemap.includes(`https://shai-systems.com/${url}`), `Missing sitemap entry: /${url}`);
}

if (failures.length) {
  console.error(failures.map(item => `FAIL: ${item}`).join('\n'));
  process.exit(1);
}
console.log(`PASS: ${generated.length} pages, 6 topic-picker cases, ${articles.length + englishArticles.length} standalone-answer checks.`);
