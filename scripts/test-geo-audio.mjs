import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const pages = [
  {
    file: 'audio/index.html',
    lang: 'he',
    dir: 'rtl',
    canonical: 'https://shai-systems.com/audio/',
    alternate: 'https://shai-systems.com/en/audio/',
  },
  {
    file: 'en/audio/index.html',
    lang: 'en',
    dir: 'ltr',
    canonical: 'https://shai-systems.com/en/audio/',
    alternate: 'https://shai-systems.com/audio/',
  },
];

for (const page of pages) {
  const html = read(page.file);
  check(html.includes(`<html lang="${page.lang}" dir="${page.dir}">`), `${page.file}: lang or dir is wrong`);
  check(html.includes(`<link rel="canonical" href="${page.canonical}"`), `${page.file}: canonical is wrong`);
  check(html.includes(`href="${page.alternate}"`), `${page.file}: reciprocal hreflang is missing`);
  check((html.match(/<h1[\s>]/g) || []).length === 1, `${page.file}: expected one H1`);
  check(!/[—–]/.test(html), `${page.file}: decorative long dash found`);

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  check(jsonLd.length > 0, `${page.file}: JSON-LD is missing`);
  for (const match of jsonLd) {
    try { JSON.parse(match[1]); } catch (error) { failures.push(`${page.file}: invalid JSON-LD: ${error.message}`); }
  }

  for (const match of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const href = match[1];
    if (href === '/') continue;
    const relative = href.endsWith('/') ? `${href.slice(1)}index.html` : href.slice(1);
    check(fs.existsSync(path.join(root, relative)), `${page.file}: missing internal target ${href}`);
  }
}

const llms = read('llms.txt');
check(llms.startsWith('# Shai Smart Systems\n\n> '), 'llms.txt: required H1 and summary blockquote are missing');
check(llms.includes('Base URL: https://shai-systems.com/'), 'llms.txt: Base URL is missing');
check(!llms.includes('](\/'), 'llms.txt: links must be absolute');
check(!/[—–]/.test(llms), 'llms.txt: decorative long dash found');

const sitemap = read('sitemap.xml');
for (const url of ['https://shai-systems.com/audio/', 'https://shai-systems.com/en/audio/']) {
  check((sitemap.match(new RegExp(`<loc>${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}<\\/loc>`, 'g')) || []).length === 1, `sitemap.xml: ${url} must appear once as loc`);
}
for (const url of [
  'https://shai-systems.com/', 'https://shai-systems.com/en/',
  'https://shai-systems.com/security-cameras/', 'https://shai-systems.com/en/security-cameras/',
  'https://shai-systems.com/alarm-systems/', 'https://shai-systems.com/en/alarm-systems/',
  'https://shai-systems.com/smart-home/', 'https://shai-systems.com/en/smart-home/',
  'https://shai-systems.com/intercom/', 'https://shai-systems.com/en/intercom/',
  'https://shai-systems.com/audio/', 'https://shai-systems.com/en/audio/',
  'https://shai-systems.com/knowledge/audio/', 'https://shai-systems.com/en/knowledge/audio/',
  'https://shai-systems.com/knowledge/audio/home-audio/', 'https://shai-systems.com/en/knowledge/audio/home-audio/',
  'https://shai-systems.com/knowledge/audio/meeting-room/', 'https://shai-systems.com/en/knowledge/audio/meeting-room/',
  'https://shai-systems.com/knowledge/audio/business-zones/', 'https://shai-systems.com/en/knowledge/audio/business-zones/',
]) {
  const escaped = url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  check(new RegExp(`<loc>${escaped}<\\/loc>\\s*<lastmod>2026-12-23<\\/lastmod>`).test(sitemap), `sitemap.xml: lastmod is stale for ${url}`);
}

const home = read('index.html');
const englishHome = read('en/index.html');
const serviceCard = (html, titleAttribute) => {
  const starts = [...html.matchAll(/<(a|article) class="service-card reveal"[^>]*>/g)];
  for (let index = 0; index < starts.length; index += 1) {
    const start = starts[index];
    const end = starts[index + 1]?.index ?? html.length;
    const chunk = html.slice(start.index, end);
    if (chunk.includes(titleAttribute)) return { tag: start[1], openingTag: start[0], chunk };
  }
  return null;
};

for (const [file, html, audioHref] of [
  ['index.html', home, '/audio/'],
  ['en/index.html', englishHome, '/en/audio/'],
]) {
  const networkCard = serviceCard(html, 'data-he="תקשורת ורשת"');
  const audioCard = serviceCard(html, 'data-he="מערכות אודיו"');
  check(networkCard?.tag === 'article' && !networkCard.openingTag.includes('href='), `${file}: networking card must not link to audio`);
  check(audioCard?.tag === 'a' && audioCard.openingTag.includes(`href="${audioHref}"`), `${file}: audio title is not paired with its service link`);
}
check(home.includes('value="מערכות אודיו"'), 'index.html: audio service option is missing from the contact form');
check(read('audio/index.html').includes('שלחו תוכנית בוואטסאפ'), 'audio/index.html: room-plan CTA must use WhatsApp');
check(read('en/audio/index.html').includes('Send a plan by WhatsApp'), 'en/audio/index.html: room-plan CTA must use WhatsApp');
check(home.includes('action="https://formspree.io/f/mbdepngj"'), 'index.html: Formspree target changed');
check(englishHome.includes('action="https://formspree.io/f/mbdepngj"'), 'en/index.html: Formspree target changed');
check(home.includes('href="/privacy/"') && englishHome.includes('href="/en/privacy/"'), 'home privacy links are missing');
check(home.includes('href="accessibility.html"') && englishHome.includes('href="/accessibility.html"'), 'home accessibility links are missing');

for (const file of [
  'security-cameras/index.html', 'alarm-systems/index.html', 'smart-home/index.html', 'intercom/index.html',
  'en/security-cameras/index.html', 'en/alarm-systems/index.html', 'en/smart-home/index.html', 'en/intercom/index.html',
]) {
  const html = read(file);
  check(html.includes('<details>') && html.includes('<summary>'), `${file}: existing questions are not present in readable HTML`);
}

for (const file of [
  'knowledge/audio/index.html', 'knowledge/audio/home-audio/index.html', 'knowledge/audio/meeting-room/index.html', 'knowledge/audio/business-zones/index.html',
]) check(read(file).includes('href="/audio/"'), `${file}: Hebrew audio service link is missing`);

for (const file of [
  'en/knowledge/audio/index.html', 'en/knowledge/audio/home-audio/index.html', 'en/knowledge/audio/meeting-room/index.html', 'en/knowledge/audio/business-zones/index.html',
]) check(read(file).includes('href="/en/audio/"'), `${file}: English audio service link is missing`);

check(!fs.existsSync(path.join(root, 'planning/project-case-studies-and-budget-inputs.md')), 'internal planning notes must stay outside the publish root');

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('GEO/audio checks passed.');
