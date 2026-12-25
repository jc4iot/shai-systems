import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyticsScriptTag, mainScriptVersion, contactEventsVersion, knowledgeScriptVersion } from './analytics-config.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>https:\/\/shai-systems\.com(\/[^<]*)<\/loc>/g)].map(match => match[1]);

function fileForUrl(urlPath) {
  if (urlPath === '/') return path.join(root, 'index.html');
  return path.join(root, urlPath.replace(/^\//, ''), 'index.html');
}

function removeLegacyGoogleTag(html) {
  html = html.replace(/\s*<!-- Google tag \(gtag\.js\) -->\s*/g, '\n');
  html = html.replace(/\s*<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-KB5NENJCQK"><\/script>\s*/g, '\n');
  html = html.replace(/\s*<script>\s*window\.dataLayer\s*=\s*window\.dataLayer\s*\|\|\s*\[\];\s*function gtag\(\)\{dataLayer\.push\(arguments\);?\}\s*gtag\('js',\s*new Date\(\)\);\s*gtag\('config',\s*'G-KB5NENJCQK'\);\s*<\/script>\s*/g, '\n');
  html = html.replace(/\s*<script>\s*window\.dataLayer\s*=\s*window\.dataLayer\s*\|\|\s*\[\];\s*function gtag\(\)\{dataLayer\.push\(arguments\);\}\s*gtag\('js',\s*new Date\(\)\);\s*gtag\('config',\s*'G-KB5NENJCQK'\);\s*<\/script>\s*/g, '\n');
  html = html.replace(/\s*<!-- Google Tag Manager[^>]*-->\s*\n\s*<!-- <script>\.\.\.<\/script> -->\s*/g, '\n');
  html = html.replace(/\n<meta charset=/g, '\n  <meta charset=');
  html = html.replace(/\n<title>/g, '\n  <title>');
  html = html.replace(/\n<script defer src="\/contact-events\.js/g, '\n  <script defer src="/contact-events.js');
  return html;
}

for (const urlPath of urls) {
  const file = fileForUrl(urlPath);
  if (!fs.existsSync(file)) throw new Error(`Missing sitemap target: ${urlPath}`);
  let html = removeLegacyGoogleTag(fs.readFileSync(file, 'utf8'));
  html = html.replace(/\s*<script defer src="\/analytics\.js\?v=[^"]+"><\/script>/g, '');
  html = html.replace(/\/contact-events\.js\?v=[^"]+/g, `/contact-events.js?v=${contactEventsVersion}`);
  html = html.replace(/\/knowledge\/knowledge\.js\?v=[^"]+/g, `/knowledge/knowledge.js?v=${knowledgeScriptVersion}`);
  html = html.replace(/(?:\/)?script\.js\?v=[^"]+/g, `/script.js?v=${mainScriptVersion}`);
  html = html.replace(/(<meta charset="UTF-8"\s*\/?>)/i, `$1\n${analyticsScriptTag}`);
  fs.writeFileSync(file, html);
}

// These are not canonical sitemap URLs. Accessibility is a public page; the
// PDF-only one-pager must never generate analytics traffic during rendering.
const accessibility = path.join(root, 'accessibility.html');
if (fs.existsSync(accessibility)) {
  let html = removeLegacyGoogleTag(fs.readFileSync(accessibility, 'utf8'));
  html = html.replace(/\s*<script defer src="\/analytics\.js\?v=[^"]+"><\/script>/g, '');
  html = html.replace(/(<meta charset="UTF-8"\s*\/?>)/i, `$1\n${analyticsScriptTag}`);
  fs.writeFileSync(accessibility, html);
}

const onepager = path.join(root, 'onepager.html');
if (fs.existsSync(onepager)) {
  fs.writeFileSync(onepager, removeLegacyGoogleTag(fs.readFileSync(onepager, 'utf8')));
}

console.log(`Synced shared analytics on ${urls.length} canonical pages.`);

