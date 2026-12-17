import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, categories, articles, englishArticles } from './content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const allArticles = [...articles, ...englishArticles];
const byId = new Map(allArticles.map(article => [article.id, article]));
const categoryById = new Map(categories.map(category => [category.id, category]));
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
  <link rel="stylesheet" href="/style.css?v=20261210b" />
  <link rel="stylesheet" href="/knowledge/knowledge.css?v=20261217a" />
  <script defer src="/contact-events.js?v=20261210a"></script>
  <script defer src="/knowledge/knowledge.js?v=20261217a"></script>`;
}

function header(lang = 'he', languageHref = null) {
  const isHe = lang === 'he';
  return `<a href="#main-content" class="skip-link">${isHe ? 'דלג לתוכן הראשי' : 'Skip to main content'}</a>
  <nav id="navbar" class="knowledge-nav" aria-label="${isHe ? 'ניווט ראשי' : 'Main navigation'}"><div class="container"><div class="nav__inner">
    <a href="${isHe ? '/' : '/en/'}" class="nav__logo" aria-label="${isHe ? 'שי מערכות חכמות, עמוד הבית' : 'Shai Smart Systems, home'}"><img src="/images/logo-light.svg" alt="${isHe ? site.name : 'Shai Smart Systems'}" class="nav__logo-img" width="120" height="40" /></a>
    <ul class="nav__links" role="list"><li><a href="${isHe ? '/#services' : '/en/#services'}">${isHe ? 'שירותים' : 'Services'}</a></li><li><a href="/knowledge/">${isHe ? 'מרכז הידע' : 'Knowledge centre'}</a></li><li><a href="${isHe ? '/#contact' : '/en/#contact'}">${isHe ? 'יצירת קשר' : 'Contact'}</a></li></ul>
    <div class="nav__right">${languageHref ? `<a href="${languageHref}" class="lang-toggle__btn" lang="${isHe ? 'en' : 'he'}">${isHe ? 'English' : 'עברית'}</a>` : ''}<a href="${isHe ? '/#contact' : '/en/#contact'}" class="btn btn--dark service-nav__back">${isHe ? 'התייעצות' : 'Consultation'}</a></div>
  </div></div></nav>`;
}

function footer(lang = 'he') {
  const isHe = lang === 'he';
  return `<footer class="service-footer knowledge-footer"><div class="container service-footer__inner"><a href="${isHe ? '/' : '/en/'}"><img src="/images/logo-light.svg" alt="${isHe ? site.name : 'Shai Smart Systems'}" width="120" height="61" /></a><div class="service-footer__contact"><a href="/knowledge/">${isHe ? 'מרכז הידע' : 'Knowledge centre'}</a><a href="${site.phoneHref}" dir="ltr">${site.phone}</a><a href="mailto:shaisystems5@gmail.com">shaisystems5@gmail.com</a><a href="/accessibility.html">${isHe ? 'נגישות' : 'Accessibility (Hebrew)'}</a></div></div></footer>`;
}

function breadcrumb(items, lang = 'he') {
  return `<nav class="breadcrumbs knowledge-breadcrumbs" aria-label="${lang === 'he' ? 'פירורי לחם' : 'Breadcrumbs'}">${items.map((item, index) => item.href ? `<a href="${item.href}">${escapeHtml(item.label)}</a>${index < items.length - 1 ? '<span aria-hidden="true">/</span>' : ''}` : `<span aria-current="page">${escapeHtml(item.label)}</span>`).join('')}</nav>`;
}

function jsonLd(value) {
  return `<script type="application/ld+json">${JSON.stringify(value).replaceAll('<', '\\u003c')}</script>`;
}

function guideCard(article) {
  const category = article.category ? categoryById.get(article.category) : null;
  return `<article class="knowledge-card" data-category="${article.category || 'planning'}" data-journeys="${escapeHtml((article.journeys || []).join(' '))}">
    <p class="knowledge-card__meta">${escapeHtml(category?.name || 'מדריך רוחב')}</p>
    <h3><a href="/knowledge/${article.path}/">${escapeHtml(article.title)}</a></h3>
    <p>${escapeHtml(article.summary)}</p>
    <a class="knowledge-card__link" href="/knowledge/${article.path}/">למדריך המלא <span aria-hidden="true">←</span></a>
  </article>`;
}

function mainIndex() {
  const canonical = '/knowledge/';
  const title = 'מרכז הידע לבית חכם, אבטחה, רשת ואודיו';
  const description = 'מדריכים מעשיים לתכנון מצלמות, אזעקה, בית חכם, רשת, אינטרקום ואודיו לפני בנייה, שיפוץ או שדרוג.';
  const collection = { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${site.baseUrl}${canonical}#webpage`, url: `${site.baseUrl}${canonical}`, name: title, description, inLanguage: 'he-IL', isPartOf: { '@id': `${site.baseUrl}/#website` }, hasPart: articles.map(article => ({ '@type': 'Article', '@id': `${site.baseUrl}/knowledge/${article.path}/#article`, url: `${site.baseUrl}/knowledge/${article.path}/`, headline: article.title })) };
  return `<!DOCTYPE html><html lang="he" dir="rtl"><head>${sharedHead({ title, description, canonical })}${jsonLd(collection)}</head><body class="service-page knowledge-page">${header()}
  <main id="main-content">
    <header class="knowledge-hero"><div class="container">${breadcrumb([{label:'עמוד הבית',href:'/'},{label:'מרכז הידע'}])}<p class="eyebrow">מתכננים לפני שבוחרים ציוד</p><h1>${title}</h1><p class="knowledge-hero__lead">תשובות מעשיות לשאלות שעולות לפני התקנה, בזמן בנייה או כשמערכת קיימת כבר לא מתאימה. כל מדריך מסביר מה משנה את ההחלטה ואילו פרטים כדאי להכין לשיחה מקצועית.</p></div></header>
    <section class="knowledge-search-section" aria-labelledby="knowledge-search-title"><div class="container"><div class="knowledge-search-box"><div><p class="eyebrow">חיפוש מקומי באתר</p><h2 id="knowledge-search-title">כתבו את השאלה כמו שהייתם שואלים בטלפון</h2></div><form role="search" class="knowledge-search" data-knowledge-search novalidate><label for="knowledge-query">מה אתם רוצים לברר?</label><div class="knowledge-search__row"><input id="knowledge-query" type="search" autocomplete="off" placeholder="לדוגמה: אין Wi-Fi בממ״ד" aria-describedby="knowledge-search-help" /><button class="btn btn--dark" type="submit">חיפוש</button></div><p id="knowledge-search-help">החיפוש פועל בדפדפן ואינו שולח את השאלה לשרת חיפוש.</p></form><div class="knowledge-search-results" data-search-results aria-live="polite" aria-atomic="false"></div></div></div></section>
    <section class="section section--white" aria-labelledby="journeys-title"><div class="container"><div class="section-header section-header--stacked"><p class="eyebrow">לפי השלב שלכם</p><h2 class="heading-lg" id="journeys-title">שלושה מסלולים לאותם מדריכים</h2></div><div class="knowledge-journeys"><a href="#all-guides" data-journey="בנייה ושיפוץ"><strong>בנייה ושיפוץ</strong><span>החלטות שכדאי לקבל לפני שסוגרים קירות, תקרות ותוכנית חשמל.</span></a><a href="#all-guides" data-journey="בחירה ושדרוג"><strong>בחירה ושדרוג</strong><span>מה להשוות ומה לברר לפני שמחליפים או מוסיפים מערכת.</span></a><a href="#all-guides" data-journey="מערכת קיימת"><strong>מערכת קיימת</strong><span>איך לזהות מה מותקן ומה צריך לבדוק לפני שינוי.</span></a></div></div></section>
    <section class="section section--alt" aria-labelledby="categories-title"><div class="container"><div class="section-header section-header--stacked"><p class="eyebrow">שישה תחומים</p><h2 class="heading-lg" id="categories-title">עיון לפי מערכת</h2></div><div class="knowledge-category-grid">${categories.map(category => `<a class="knowledge-category" href="/knowledge/${category.path}/"><span>${escapeHtml(category.short)}</span><h3>${escapeHtml(category.name)}</h3><p>${escapeHtml(category.description)}</p><b>למדריכי המדור ←</b></a>`).join('')}</div></div></section>
    <section id="all-guides" class="section section--white" aria-labelledby="all-guides-title"><div class="container"><div class="section-header section-header--stacked"><p class="eyebrow">כל המדריכים</p><h2 class="heading-lg" id="all-guides-title">תשובה מלאה לכל החלטה</h2><p class="body-md" data-guide-filter-status>מוצגים כל 15 המדריכים</p></div><div class="knowledge-card-grid" data-guide-grid>${articles.map(guideCard).join('')}</div></div></section>
  </main>${footer()}</body></html>`;
}

function categoryPage(category) {
  const categoryArticles = articles.filter(article => article.category === category.id);
  const canonical = `/knowledge/${category.path}/`;
  const title = `${category.name} - מדריכים לפני תכנון והתקנה`;
  const collection = { '@context': 'https://schema.org', '@type': 'CollectionPage', url: `${site.baseUrl}${canonical}`, name: title, description: category.description, inLanguage: 'he-IL', isPartOf: { '@id': `${site.baseUrl}/knowledge/#webpage` }, hasPart: categoryArticles.map(article => ({ '@type': 'Article', url: `${site.baseUrl}/knowledge/${article.path}/`, headline: article.title })) };
  return `<!DOCTYPE html><html lang="he" dir="rtl"><head>${sharedHead({ title, description: category.description, canonical })}${jsonLd(collection)}</head><body class="service-page knowledge-page">${header()}<main id="main-content"><header class="knowledge-hero knowledge-hero--compact"><div class="container">${breadcrumb([{label:'עמוד הבית',href:'/'},{label:'מרכז הידע',href:'/knowledge/'},{label:category.name}])}<p class="eyebrow">${escapeHtml(category.short)}</p><h1>${escapeHtml(category.name)}</h1><p class="knowledge-hero__lead">${escapeHtml(category.description)}</p><a class="btn btn--outline" href="${category.serviceUrl}">לעמוד השירות</a></div></header><section class="section section--white"><div class="container"><div class="knowledge-card-grid">${categoryArticles.map(guideCard).join('')}</div><div class="knowledge-back"><a href="/knowledge/">← חזרה לכל המדורים</a></div></div></section></main>${footer()}</body></html>`;
}

function articlePage(article) {
  const lang = article.lang || 'he';
  const isHe = lang === 'he';
  const category = categoryById.get(article.category);
  const canonical = `/${article.path}/`.replace('/cameras/', '/knowledge/cameras/').replace('/alarms/', '/knowledge/alarms/').replace('/smart-home/', '/knowledge/smart-home/').replace('/network/', '/knowledge/network/').replace('/intercom/', '/knowledge/intercom/').replace('/audio/', '/knowledge/audio/').replace('/before-closing-walls/', '/knowledge/before-closing-walls/');
  const actualCanonical = article.path.startsWith('en/') ? `/${article.path}/` : canonical;
  const alternate = isHe ? article.englishPath : article.hebrewPath;
  const articleUrl = `${site.baseUrl}${actualCanonical}`;
  const crumbs = isHe ? [{label:'עמוד הבית',href:'/'},{label:'מרכז הידע',href:'/knowledge/'},...(category ? [{label:category.name,href:`/knowledge/${category.path}/`}] : []),{label:article.title}] : [{label:'Home',href:'/en/'},{label:'Home in Israel guide'}];
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': `${articleUrl}#article`, headline: article.title, description: article.summary, inLanguage: isHe ? 'he-IL' : 'en', datePublished: releaseDate, dateModified: releaseDate, mainEntityOfPage: { '@id': `${articleUrl}#webpage` }, author: { '@id': `${site.baseUrl}/#organization` }, publisher: { '@id': `${site.baseUrl}/#organization` } },
    { '@type': 'WebPage', '@id': `${articleUrl}#webpage`, url: articleUrl, name: article.title, description: article.meta, inLanguage: isHe ? 'he-IL' : 'en', isPartOf: { '@id': `${site.baseUrl}/#website` }, breadcrumb: { '@id': `${articleUrl}#breadcrumb` }, mainEntity: { '@id': `${articleUrl}#article` } },
    { '@type': 'BreadcrumbList', '@id': `${articleUrl}#breadcrumb`, itemListElement: crumbs.filter(item => item.href).map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.label, item: `${site.baseUrl}${item.href}` })).concat({ '@type': 'ListItem', position: crumbs.length, name: article.title, item: articleUrl }) },
  ] };
  const related = isHe ? (article.related || []).map(id => byId.get(id)).filter(Boolean) : [];
  const sourceMarkup = article.sources?.length ? `<section class="knowledge-sources"><h2>${isHe ? 'מקורות לדגם או לטכנולוגיה' : 'Technical references'}</h2><ul>${article.sources.map(source => `<li><a href="${source.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a></li>`).join('')}</ul></section>` : '';
  const whatsappText = encodeURIComponent(isHe ? `שלום, קראתי את המדריך "${article.title}" ואשמח להתייעץ` : `Hi, I read “${article.title}” and would like to consult`);
  return `<!DOCTYPE html><html lang="${lang}" dir="${isHe ? 'rtl' : 'ltr'}"><head>${sharedHead({ title: article.title, description: article.meta, canonical: actualCanonical, lang, alternate })}${jsonLd(schema)}</head><body class="${isHe ? '' : 'lang-en '}service-page knowledge-page knowledge-article" data-knowledge-article="${article.id}">${header(lang, alternate)}<main id="main-content"><header class="knowledge-article-hero"><div class="container knowledge-reading-width">${breadcrumb(crumbs, lang)}<p class="eyebrow">${escapeHtml(category?.name || (isHe ? 'מדריך תכנון' : 'Home security in Israel'))}</p><h1>${escapeHtml(article.title)}</h1><p class="knowledge-article-summary">${escapeHtml(article.summary)}</p>${article.printable ? '<button type="button" class="btn btn--outline" data-print-checklist>הדפסת הרשימה</button>' : ''}</div></header><div class="knowledge-article-layout container"><article class="knowledge-article-body">${article.body}${sourceMarkup}<aside class="knowledge-disclaimer" aria-label="${isHe ? 'הבהרה מקצועית' : 'Professional note'}"><p>${escapeHtml(article.disclaimer)}</p></aside><section class="knowledge-cta"><p class="eyebrow">${isHe ? 'השלב הבא' : 'Next step'}</p><h2>${escapeHtml(article.cta)}</h2><p>${isHe ? 'שלחו את הפרטים שכבר אספתם. אין צורך לבחור ציוד לפני השיחה.' : 'Send the details you already have. You do not need to choose equipment before the conversation.'}</p><div class="service-cta__actions"><a class="btn btn--dark" href="${site.whatsapp}?text=${whatsappText}" target="_blank" rel="noopener noreferrer" data-knowledge-cta="whatsapp">${isHe ? 'פתיחת WhatsApp' : 'Open WhatsApp'}</a><a class="btn btn--outline" href="${article.serviceUrl}" data-knowledge-cta="service">${isHe ? 'לעמוד השירות' : 'Service page'}</a></div></section>${related.length ? `<section class="knowledge-related"><h2>מדריכים קשורים</h2><div class="knowledge-related-grid">${related.map(item => `<a href="/knowledge/${item.path}/"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.summary)}</span></a>`).join('')}</div></section>` : ''}</article><aside class="knowledge-toc"><div><p>${isHe ? 'במדריך הזה' : 'In this guide'}</p><ul data-article-toc></ul>${category ? `<a href="/knowledge/${category.path}/">${isHe ? `כל מדריכי ${category.name}` : 'More guides'}</a>` : `<a href="/knowledge/">${isHe ? 'כל המדריכים' : 'Knowledge centre'}</a>`}</div></aside></div></main>${footer(lang)}</body></html>`;
}

write('knowledge/index.html', mainIndex());
for (const category of categories) write(`knowledge/${category.path}/index.html`, categoryPage(category));
for (const article of articles) write(`knowledge/${article.path}/index.html`, articlePage(article));
for (const article of englishArticles) write(`${article.path}/index.html`, articlePage(article));

const searchIndex = articles.map(article => ({ id: article.id, u: `/knowledge/${article.path}/`, t: article.title, s: article.summary, a: article.aliases, c: categoryById.get(article.category)?.name || 'תכנון', j: article.journeys }));
write('knowledge/search-index.json', `${JSON.stringify(searchIndex)}\n`);
write('knowledge/content-manifest.json', `${JSON.stringify({ generatedAt: releaseDate, categories: categories.length, hebrewArticles: articles.length, englishArticles: englishArticles.length, paths: allArticles.map(article => article.path) }, null, 2)}\n`);

const sitemapPath = path.join(root, 'sitemap.xml');
const originalSitemap = fs.readFileSync(sitemapPath, 'utf8').replace(/\s*<!-- knowledge:start -->[\s\S]*?<!-- knowledge:end -->\s*/g, '\n');
const urls = ['/knowledge/', ...categories.map(category => `/knowledge/${category.path}/`), ...articles.map(article => `/knowledge/${article.path}/`), ...englishArticles.map(article => `/${article.path}/`)];
const entries = urls.map(url => `  <url>\n    <loc>${site.baseUrl}${url}</loc>\n    <lastmod>${releaseDate}</lastmod>\n    <changefreq>monthly</changefreq>\n  </url>`).join('\n');
fs.writeFileSync(sitemapPath, originalSitemap.replace('</urlset>', `  <!-- knowledge:start -->\n${entries}\n  <!-- knowledge:end -->\n</urlset>`));

console.log(`Generated ${categories.length} category pages, ${articles.length} Hebrew guides and ${englishArticles.length} English guide.`);
