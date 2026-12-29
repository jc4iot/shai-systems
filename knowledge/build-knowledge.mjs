import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, categories, articles } from './content.mjs';
import { englishCategories, englishArticles } from './content-en.mjs';
import { analyticsScriptTag, contactEventsVersion, knowledgeScriptVersion } from '../scripts/analytics-config.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const allArticles = [...articles, ...englishArticles];
const byId = new Map(allArticles.map(article => [article.id, article]));
const categoryById = new Map(categories.map(category => [category.id, category]));
const englishCategoryById = new Map(englishCategories.map(category => [category.id, category]));
const englishByTranslationKey = new Map(englishArticles.map(article => [article.translationKey, article]));
const releaseDate = '2026-12-17';

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function write(relativePath, content) {
  const target = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content.trimStart().replaceAll('\r\n', '\n'));
}

function sharedHead({ title, description, canonical, lang = 'he', alternate }) {
  const locale = lang === 'he' ? 'he_IL' : 'en_US';
  const alternateTags = alternate ? `\n  <link rel="alternate" hreflang="${lang === 'he' ? 'en' : 'he-IL'}" href="${site.baseUrl}${alternate}" />\n  <link rel="alternate" hreflang="x-default" href="${site.baseUrl}${lang === 'he' ? canonical : alternate}" />` : '';
  return `
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} | ${lang === 'he' ? site.name : 'Shai Smart Systems'}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${site.baseUrl}${canonical}" />
  <link rel="alternate" hreflang="${lang === 'he' ? 'he-IL' : 'en'}" href="${site.baseUrl}${canonical}" />${alternateTags}
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${site.baseUrl}${canonical}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${site.baseUrl}/images/hero-lifestyle.jpg" />
  <meta property="og:locale" content="${locale}" />
  <meta property="og:site_name" content="${lang === 'he' ? site.name : 'Shai Smart Systems'}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="stylesheet" href="/style.css?v=20261218a" />
  <link rel="stylesheet" href="/knowledge/knowledge.css?v=20261218a" />
${analyticsScriptTag}
  <script defer src="/contact-events.js?v=${contactEventsVersion}"></script>
  <script defer src="/knowledge/knowledge.js?v=${knowledgeScriptVersion}"></script>`;
}

function header(lang = 'he', languageHref = null) {
  const isHe = lang === 'he';
  const knowledgeHome = isHe ? '/knowledge/' : '/en/knowledge/';
  const languageControl = languageHref ? (isHe
    ? `<a href="${languageHref}" class="lang-toggle__btn lang-toggle__btn--en" lang="en" dir="ltr" aria-label="English version"><svg class="flag-uk" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="knowledge-ukc"><circle cx="10" cy="10" r="9.5"/></clipPath></defs><g clip-path="url(#knowledge-ukc)"><rect width="20" height="20" fill="#012169"/><path d="M0,0 L20,20 M0,20 L20,0" stroke="white" stroke-width="6"/><path d="M0,0 L20,20 M0,20 L20,0" stroke="#C8102E" stroke-width="3"/><path d="M10,0 V20 M0,10 H20" stroke="white" stroke-width="7"/><path d="M10,0 V20 M0,10 H20" stroke="#C8102E" stroke-width="4"/></g><circle cx="10" cy="10" r="9.5" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="0.5"/></svg><span class="lang-toggle__en-label">English</span></a>`
    : `<a href="${languageHref}" class="lang-toggle__btn" lang="he" dir="rtl" aria-label="גרסה בעברית">עברית</a>`) : '';
  return `<a href="#main-content" class="skip-link">${isHe ? 'דלג לתוכן הראשי' : 'Skip to main content'}</a>
  <nav id="navbar" class="knowledge-nav" aria-label="${isHe ? 'ניווט ראשי' : 'Main navigation'}"><div class="container"><div class="nav__inner">
    <a href="${isHe ? '/' : '/en/'}" class="nav__logo" aria-label="${isHe ? 'שי מערכות חכמות, עמוד הבית' : 'Shai Smart Systems, home'}"><img src="/images/logo-light.svg" alt="${isHe ? site.name : 'Shai Smart Systems'}" class="nav__logo-img" width="120" height="40" /></a>
    <ul class="nav__links" role="list"><li><a href="${isHe ? '/#services' : '/en/#services'}">${isHe ? 'שירותים' : 'Services'}</a></li><li><a href="${knowledgeHome}">${isHe ? 'מרכז הידע' : 'Knowledge centre'}</a></li><li><a href="${isHe ? '/#contact' : '/en/#contact'}">${isHe ? 'יצירת קשר' : 'Contact'}</a></li></ul>
    <div class="nav__right">${languageControl}<a href="${isHe ? '/#contact' : '/en/#contact'}" class="btn btn--dark service-nav__back">${isHe ? 'התייעצות' : 'Book a consultation'}</a><button type="button" class="nav__hamburger" data-knowledge-menu-button aria-label="${isHe ? 'פתח תפריט' : 'Open menu'}" aria-expanded="false" aria-controls="knowledge-mobile-nav"><span></span><span></span><span></span></button></div>
  </div></div></nav><div class="mobile-nav" id="knowledge-mobile-nav" data-knowledge-menu role="navigation" aria-label="${isHe ? 'תפריט מובייל' : 'Mobile menu'}"><a href="${isHe ? '/#services' : '/en/#services'}">${isHe ? 'שירותים' : 'Services'}</a><a href="${knowledgeHome}">${isHe ? 'מרכז הידע' : 'Knowledge centre'}</a><a href="${isHe ? '/#contact' : '/en/#contact'}">${isHe ? 'יצירת קשר' : 'Contact'}</a></div>`;
}

function footer(lang = 'he') {
  const isHe = lang === 'he';
  return `<footer class="service-footer knowledge-footer"><div class="container service-footer__inner"><a href="${isHe ? '/' : '/en/'}"><img src="/images/logo-light.svg" alt="${isHe ? site.name : 'Shai Smart Systems'}" width="120" height="61" /></a><div class="service-footer__contact"><a href="${isHe ? '/knowledge/' : '/en/knowledge/'}">${isHe ? 'מרכז הידע' : 'Knowledge centre'}</a><a class="knowledge-phone" href="${site.phoneHref}" aria-label="${isHe ? 'התקשרו לשי מערכות' : 'Call Shai Smart Systems'}"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg></a><a href="mailto:shaisystems5@gmail.com">shaisystems5@gmail.com</a><a href="/accessibility.html">${isHe ? 'נגישות' : 'Accessibility (Hebrew)'}</a></div></div></footer>`;
}

function breadcrumb(items, lang = 'he') {
  return `<nav class="breadcrumbs knowledge-breadcrumbs" aria-label="${lang === 'he' ? 'פירורי לחם' : 'Breadcrumbs'}">${items.map((item, index) => item.href ? `<a href="${item.href}">${escapeHtml(item.label)}</a>${index < items.length - 1 ? '<span aria-hidden="true">/</span>' : ''}` : `<span aria-current="page">${escapeHtml(item.label)}</span>`).join('')}</nav>`;
}

function jsonLd(value) {
  return `<script type="application/ld+json">${JSON.stringify(value).replaceAll('<', '\\u003c')}</script>`;
}

function guideCard(article, lang = 'he') {
  const isHe = lang === 'he';
  const category = article.category ? (isHe ? categoryById : englishCategoryById).get(article.category) : null;
  const href = isHe ? `/knowledge/${article.path}/` : `/${article.path}/`;
  return `<a class="knowledge-card" href="${href}" data-category="${article.category || 'planning'}" data-journeys="${escapeHtml((article.journeys || []).join(' '))}">
    <p class="knowledge-card__meta">${escapeHtml(category?.name || (isHe ? 'מדריך רוחב' : 'Planning guide'))}</p>
    <h3>${escapeHtml(article.title)}</h3>
    <p>${escapeHtml(article.summary)}</p>
  </a>`;
}

function mainIndex(lang = 'he') {
  const isHe = lang === 'he';
  const localCategories = isHe ? categories : englishCategories;
  const localArticles = isHe ? articles : englishArticles;
  const canonical = isHe ? '/knowledge/' : '/en/knowledge/';
  const alternate = isHe ? '/en/knowledge/' : '/knowledge/';
  const title = isHe ? 'מרכז הידע לבית חכם, אבטחה, רשת ואודיו' : 'Knowledge centre for smart homes, security, networking and audio';
  const description = isHe ? 'מדריכים מעשיים לתכנון מצלמות, אזעקה, בית חכם, רשת, אינטרקום ואודיו לפני בנייה, שיפוץ או שדרוג.' : 'Plan cameras, alarms, smart-home controls, networking, intercom and audio before you build, renovate or upgrade.';
  const collection = { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${site.baseUrl}${canonical}#webpage`, url: `${site.baseUrl}${canonical}`, name: title, description, inLanguage: isHe ? 'he-IL' : 'en', isPartOf: { '@id': `${site.baseUrl}/#website` }, hasPart: localArticles.map(article => ({ '@type': 'Article', '@id': `${site.baseUrl}${isHe ? `/knowledge/${article.path}/` : `/${article.path}/`}#article`, url: `${site.baseUrl}${isHe ? `/knowledge/${article.path}/` : `/${article.path}/`}`, headline: article.title })) };
  const topicOptions = isHe
    ? `<li><a id="topic-cameras" role="option" href="/knowledge/cameras/" data-topic-aliases="מצלמה מצלמות אבטחה צילום לילה cctv">מצלמות</a></li><li><a id="topic-alarms" role="option" href="/knowledge/alarms/" data-topic-aliases="אזעקה אזעקות עזקה עזקות התראה התרעה גלאי גילוי מחיר עלות עולה">אזעקות</a></li><li><a id="topic-smart-home" role="option" href="/knowledge/smart-home/" data-topic-aliases="בית חכם חשמל חכם אוטומציה תריסים תאורה">בית חכם</a></li><li><a id="topic-network" role="option" href="/knowledge/network/" data-topic-aliases="תקשורת רשת אינטרנט וייפיי wifi wi-fi ממד ממ״ד">תקשורת ורשת</a></li><li><a id="topic-intercom" role="option" href="/knowledge/intercom/" data-topic-aliases="אינטרקום בקרת כניסה שער ועד בית">אינטרקום</a></li><li><a id="topic-audio" role="option" href="/knowledge/audio/" data-topic-aliases="אודיו שמע מוזיקה רמקול רמקולים מולטימדיה">אודיו</a></li>`
    : `<li><a id="topic-cameras" role="option" href="/en/knowledge/cameras/" data-topic-aliases="camera cameras security cctv night vision coverage cost">Cameras</a></li><li><a id="topic-alarms" role="option" href="/en/knowledge/alarms/" data-topic-aliases="alarm alarms detector detection alert pets break in water leak cost price">Alarms</a></li><li><a id="topic-smart-home" role="option" href="/en/knowledge/smart-home/" data-topic-aliases="smart home home automation lighting shutters scenes">Smart home</a></li><li><a id="topic-network" role="option" href="/en/knowledge/network/" data-topic-aliases="network networking internet wifi wi-fi safe room mamad ethernet">Networking and Wi-Fi</a></li><li><a id="topic-intercom" role="option" href="/en/knowledge/intercom/" data-topic-aliases="intercom access control gate apartment building">Intercom</a></li><li><a id="topic-audio" role="option" href="/en/knowledge/audio/" data-topic-aliases="audio music speaker speakers multimedia meeting room">Audio</a></li>`;
  const journeys = isHe
    ? `<a href="#all-guides" data-journey="בנייה ושיפוץ"><strong>בנייה ושיפוץ</strong><span>מה כדאי להחליט ולתאם לפני שסוגרים קירות, תקרות ותוכנית חשמל.</span></a><a href="#all-guides" data-journey="בחירה ושדרוג"><strong>בחירה ושדרוג</strong><span>מה להשוות ומה לברר לפני שמחליפים או מוסיפים מערכת.</span></a><a href="#all-guides" data-journey="מערכת קיימת"><strong>מערכת קיימת</strong><span>איך לזהות מה מותקן ומה צריך לבדוק לפני שינוי.</span></a>`
    : `<a href="#all-guides" data-journey="Building and renovating"><strong>Building and renovating</strong><span>What to plan with your electrician before the walls and ceilings are closed up.</span></a><a href="#all-guides" data-journey="Choosing and upgrading"><strong>Choosing or upgrading a system</strong><span>What to check before you add or replace equipment.</span></a><a href="#all-guides" data-journey="Existing system"><strong>Working with an existing system</strong><span>How to identify what you have before you change it.</span></a>`;
  return `<!DOCTYPE html><html lang="${lang}" dir="${isHe ? 'rtl' : 'ltr'}"><head>${sharedHead({ title, description, canonical, lang, alternate })}${jsonLd(collection)}</head><body class="${isHe ? '' : 'lang-en '}service-page knowledge-page">${header(lang, alternate)}
  <main id="main-content">
    <header class="knowledge-hero"><div class="container">${breadcrumb(isHe ? [{label:'עמוד הבית',href:'/'},{label:'מרכז הידע'}] : [{label:'Home',href:'/en/'},{label:'Knowledge centre'}], lang)}<h1>${title}</h1><div class="knowledge-topic-picker" data-topic-picker><label id="topic-picker-title" for="knowledge-topic">${isHe ? 'איזה תחום עניין אותך?' : 'What do you need help with?'}</label><div class="knowledge-topic-combobox"><input id="knowledge-topic" type="text" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="knowledge-topic-list" placeholder="${isHe ? 'בחרו תחום או התחילו להקליד' : 'Choose a topic or start typing'}" /><ul id="knowledge-topic-list" class="knowledge-topic-list" role="listbox" hidden>${topicOptions}</ul></div><p class="knowledge-topic-hint" data-topic-status aria-live="polite"></p></div><p class="knowledge-hero__lead">${isHe ? 'מתכננים בית, שיפוץ או פרויקט עיצוב פנים? כאן תמצאו מדריכים לתיאום תשתיות, לבחירת מערכת ולבדיקת ציוד קיים.' : 'Planning a new home, renovation or interior-design project? Use these guides to coordinate the infrastructure, compare systems and check existing equipment.'}</p></div></header>
    <section class="section section--alt" aria-label="${isHe ? 'תחומי מרכז הידע' : 'Knowledge centre topics'}"><div class="container"><h2 class="sr-only" id="knowledge-topics-title">${isHe ? 'תחומי מרכז הידע' : 'Knowledge centre topics'}</h2><div class="knowledge-category-grid">${localCategories.map(category => `<a class="knowledge-category" href="${isHe ? `/knowledge/${category.path}/` : `/en/knowledge/${category.path}/`}"><h3>${escapeHtml(category.name)}</h3><p>${escapeHtml(category.description)}</p><b>${isHe ? 'למדריכים בתחום' : 'View guides'}</b></a>`).join('')}</div></div></section>
    <section class="section section--white" aria-labelledby="journeys-title"><div class="container"><div class="section-header section-header--stacked"><h2 class="heading-lg" id="journeys-title">${isHe ? 'באיזה שלב אתם?' : 'Where are you in the process?'}</h2></div><div class="knowledge-journeys">${journeys}</div></div></section>
    <section id="all-guides" class="section section--white" aria-labelledby="all-guides-title"><div class="container"><div class="section-header section-header--stacked"><h2 class="heading-lg" id="all-guides-title" data-guide-title>${isHe ? 'כל המדריכים' : 'All guides'}</h2><a class="knowledge-guide-reset" href="#all-guides" data-guide-reset hidden>${isHe ? 'הצגת כל המדריכים' : 'Show all guides'}</a></div><div class="knowledge-card-grid" data-guide-grid>${localArticles.map(article => guideCard(article, lang)).join('')}</div></div></section>
  </main>${footer(lang)}</body></html>`;
}

function homeCinemaLink(isHe) {
  const route = isHe ? '/home-cinema/' : '/en/home-cinema/';
  const label = isHe ? 'תכנון והתקנת קולנוע ביתי' : 'Home cinema design and installation';
  return ` <a class="btn btn--outline" href="${route}" data-knowledge-cta="home_cinema">${label}</a>`;
}

function categoryPage(category, lang = 'he') {
  const isHe = lang === 'he';
  const localArticles = isHe ? articles : englishArticles;
  const categoryArticles = localArticles.filter(article => article.category === category.id);
  const canonical = isHe ? `/knowledge/${category.path}/` : `/en/knowledge/${category.path}/`;
  const alternate = isHe ? `/en/knowledge/${category.path}/` : `/knowledge/${category.path}/`;
  const title = isHe ? `${category.name}: מדריכים לפני תכנון והתקנה` : `${category.name}: planning and installation guides`;
  const collection = { '@context': 'https://schema.org', '@type': 'CollectionPage', url: `${site.baseUrl}${canonical}`, name: title, description: category.description, inLanguage: isHe ? 'he-IL' : 'en', isPartOf: { '@id': `${site.baseUrl}${isHe ? '/knowledge/' : '/en/knowledge/'}#webpage` }, hasPart: categoryArticles.map(article => ({ '@type': 'Article', url: `${site.baseUrl}${isHe ? `/knowledge/${article.path}/` : `/${article.path}/`}`, headline: article.title })) };
  const crumbs = isHe ? [{label:'עמוד הבית',href:'/'},{label:'מרכז הידע',href:'/knowledge/'},{label:category.name}] : [{label:'Home',href:'/en/'},{label:'Knowledge centre',href:'/en/knowledge/'},{label:category.name}];
  return `<!DOCTYPE html><html lang="${lang}" dir="${isHe ? 'rtl' : 'ltr'}"><head>${sharedHead({ title, description: category.description, canonical, lang, alternate })}${jsonLd(collection)}</head><body class="${isHe ? '' : 'lang-en '}service-page knowledge-page">${header(lang, alternate)}<main id="main-content"><header class="knowledge-hero knowledge-hero--compact"><div class="container">${breadcrumb(crumbs, lang)}<h1>${escapeHtml(category.name)}</h1><p class="knowledge-hero__lead">${escapeHtml(category.description)}</p><a class="btn btn--outline" href="${category.serviceUrl}">${isHe ? `לשירות ${escapeHtml(category.name)}` : `See ${escapeHtml(category.name.toLowerCase())} services`}</a>${category.id === 'audio' ? homeCinemaLink(isHe) : ''}</div></header><section class="section section--white" aria-labelledby="category-guides-title"><div class="container"><h2 class="sr-only" id="category-guides-title">${isHe ? `מדריכי ${escapeHtml(category.name)}` : `${escapeHtml(category.name)} guides`}</h2><div class="knowledge-card-grid">${categoryArticles.map(article => guideCard(article, lang)).join('')}</div><div class="knowledge-back"><a href="${isHe ? '/knowledge/' : '/en/knowledge/'}">${isHe ? 'חזרה לכל התחומים' : 'Browse all topics'}</a></div></div></section></main>${footer(lang)}</body></html>`;
}

function articlePage(article) {
  const lang = article.lang || 'he';
  const isHe = lang === 'he';
  const category = (isHe ? categoryById : englishCategoryById).get(article.category);
  const actualCanonical = isHe ? `/knowledge/${article.path}/` : `/${article.path}/`;
  const pairedEnglish = isHe ? englishByTranslationKey.get(article.id) : null;
  const alternate = isHe ? `/${pairedEnglish.path}/` : article.hebrewPath;
  const articleUrl = `${site.baseUrl}${actualCanonical}`;
  const crumbs = isHe ? [{label:'עמוד הבית',href:'/'},{label:'מרכז הידע',href:'/knowledge/'},...(category ? [{label:category.name,href:`/knowledge/${category.path}/`}] : []),{label:article.title}] : [{label:'Home',href:'/en/'},{label:'Knowledge centre',href:'/en/knowledge/'},...(category ? [{label:category.name,href:`/en/knowledge/${category.path}/`}] : []),{label:article.title}];
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': `${articleUrl}#article`, headline: article.title, description: article.summary, inLanguage: isHe ? 'he-IL' : 'en', datePublished: releaseDate, dateModified: releaseDate, mainEntityOfPage: { '@id': `${articleUrl}#webpage` }, author: { '@id': `${site.baseUrl}/#organization` }, publisher: { '@id': `${site.baseUrl}/#organization` } },
    { '@type': 'WebPage', '@id': `${articleUrl}#webpage`, url: articleUrl, name: article.title, description: article.meta, inLanguage: isHe ? 'he-IL' : 'en', isPartOf: { '@id': `${site.baseUrl}/#website` }, breadcrumb: { '@id': `${articleUrl}#breadcrumb` }, mainEntity: { '@id': `${articleUrl}#article` } },
    { '@type': 'BreadcrumbList', '@id': `${articleUrl}#breadcrumb`, itemListElement: crumbs.filter(item => item.href).map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.label, item: `${site.baseUrl}${item.href}` })).concat({ '@type': 'ListItem', position: crumbs.length, name: article.title, item: articleUrl }) },
  ] };
  const related = (article.related || []).map(id => isHe ? byId.get(id) : englishByTranslationKey.get(id)).filter(Boolean);
  const sourceMarkup = article.sources?.length ? `<section class="knowledge-sources"><h2>${isHe ? 'מקורות לדגם או לטכנולוגיה' : 'Sources and technical references'}</h2><ul>${article.sources.map(source => `<li><a href="${source.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a></li>`).join('')}</ul></section>` : '';
  const whatsappText = encodeURIComponent(isHe ? `שלום, קראתי את המדריך "${article.title}" ואשמח להתייעץ` : `Hi, I read “${article.title}” and would like to consult`);
  const printButton = article.printable ? `<button type="button" class="btn btn--outline" data-print-checklist>${isHe ? 'הדפסת הרשימה' : 'Print checklist'}</button>` : '';
  const relatedMarkup = related.length ? `<section class="knowledge-related"><h2>${isHe ? 'מדריכים קשורים' : 'You may also need'}</h2><div class="knowledge-related-grid">${related.map(item => `<a href="${isHe ? `/knowledge/${item.path}/` : `/${item.path}/`}"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.summary)}</span></a>`).join('')}</div></section>` : '';
  const categoryHref = category ? (isHe ? `/knowledge/${category.path}/` : `/en/knowledge/${category.path}/`) : (isHe ? '/knowledge/' : '/en/knowledge/');
  const categoryLink = category ? (isHe ? `כל מדריכי ${category.name}` : `Browse ${category.name.toLowerCase()} guides`) : (isHe ? 'כל המדריכים' : 'Browse all guides');
  return `<!DOCTYPE html><html lang="${lang}" dir="${isHe ? 'rtl' : 'ltr'}"><head>${sharedHead({ title: article.title, description: article.meta, canonical: actualCanonical, lang, alternate })}${jsonLd(schema)}</head><body class="${isHe ? '' : 'lang-en '}service-page knowledge-page knowledge-article" data-knowledge-article="${article.id}">${header(lang, alternate)}<main id="main-content"><header class="knowledge-article-hero"><div class="container knowledge-reading-width">${breadcrumb(crumbs, lang)}<p class="eyebrow">${escapeHtml(category?.name || (isHe ? 'מדריך תכנון' : 'Planning checklist'))}</p><h1>${escapeHtml(article.title)}</h1><p class="knowledge-article-summary">${escapeHtml(article.summary)}</p>${printButton}</div></header><div class="knowledge-article-layout container"><article class="knowledge-article-body">${article.body}${sourceMarkup}<aside class="knowledge-disclaimer" aria-label="${isHe ? 'הבהרה מקצועית' : 'Important note'}"><p>${escapeHtml(article.disclaimer)}</p></aside><section class="knowledge-cta"><p class="eyebrow">${isHe ? 'השלב הבא' : 'Need help?'}</p><h2>${escapeHtml(article.cta)}</h2><p>${isHe ? 'שלחו את הפרטים שכבר אספתם. אין צורך לבחור ציוד לפני השיחה.' : 'Send us the details you already have. You do not need to choose equipment first.'}</p><div class="service-cta__actions"><a class="btn btn--dark" href="${site.whatsapp}?text=${whatsappText}" target="_blank" rel="noopener noreferrer" data-knowledge-cta="whatsapp">${isHe ? 'פתיחת WhatsApp' : 'Ask on WhatsApp'}</a><a class="btn btn--outline" href="${article.serviceUrl}" data-knowledge-cta="service">${isHe ? 'לעמוד השירות' : 'See service details'}</a>${article.category === 'audio' ? homeCinemaLink(isHe) : ''}</div></section>${relatedMarkup}</article><aside class="knowledge-toc"><div><p>${isHe ? 'במדריך הזה' : 'On this page'}</p><ul data-article-toc></ul><a href="${categoryHref}">${categoryLink}</a></div></aside></div></main>${footer(lang)}</body></html>`;
}

write('knowledge/index.html', mainIndex('he'));
write('en/knowledge/index.html', mainIndex('en'));
for (const category of categories) write(`knowledge/${category.path}/index.html`, categoryPage(category, 'he'));
for (const category of englishCategories) write(`en/knowledge/${category.path}/index.html`, categoryPage(category, 'en'));
for (const article of articles) write(`knowledge/${article.path}/index.html`, articlePage(article));
for (const article of englishArticles) write(`${article.path}/index.html`, articlePage(article));

write('knowledge/content-manifest.json', `${JSON.stringify({ generatedAt: releaseDate, categories: categories.length, hebrewArticles: articles.length, englishArticles: englishArticles.length, paths: allArticles.map(article => article.path) }, null, 2)}\n`);

const sitemapPath = path.join(root, 'sitemap.xml');
const originalSitemap = fs.readFileSync(sitemapPath, 'utf8').replace(/\s*<!-- knowledge:start -->[\s\S]*?<!-- knowledge:end -->\s*/g, '\n');
const urls = ['/knowledge/', '/en/knowledge/', ...categories.map(category => `/knowledge/${category.path}/`), ...englishCategories.map(category => `/en/knowledge/${category.path}/`), ...articles.map(article => `/knowledge/${article.path}/`), ...englishArticles.map(article => `/${article.path}/`)];
const entries = urls.map(url => `  <url>\n    <loc>${site.baseUrl}${url}</loc>\n    <lastmod>${releaseDate}</lastmod>\n    <changefreq>monthly</changefreq>\n  </url>`).join('\n');
fs.writeFileSync(sitemapPath, originalSitemap.replace('</urlset>', `  <!-- knowledge:start -->\n${entries}\n  <!-- knowledge:end -->\n</urlset>`));

console.log(`Generated ${categories.length} categories and ${articles.length} guides in Hebrew, plus ${englishCategories.length} categories and ${englishArticles.length} guides in English.`);
