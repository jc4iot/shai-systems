import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const hebrewPath = path.join(root, 'index.html');
const englishPath = path.join(root, 'en', 'index.html');
const hebrewHtml = fs.readFileSync(hebrewPath, 'utf8').replaceAll('\r\n', '\n');
const currentEnglish = fs.readFileSync(englishPath, 'utf8').replaceAll('\r\n', '\n');

const sourceHead = currentEnglish.match(/<head>[\s\S]*?<\/head>/)?.[0];
const head = sourceHead?.includes('hero-lifestyle-mobile.jpg')
  ? sourceHead
  : sourceHead?.replace(
      '  <link rel="stylesheet"',
      '  <link rel="preload" as="image" href="/images/hero-lifestyle-mobile.jpg" media="(max-width: 700px)" fetchpriority="high" />\n  <link rel="preload" as="image" href="/images/hero-lifestyle.webp" media="(min-width: 701px)" fetchpriority="high" />\n  <link rel="stylesheet"',
    );
let body = hebrewHtml.match(/<body[\s\S]*?<\/body>/)?.[0];
if (!head || !body) throw new Error('Could not find the source head or body.');

const englishForm = currentEnglish.match(/<div class="form-card"><form id="english-lead-form"[\s\S]*?<p id="english-delivery-status" role="status"><\/p><\/div>/)?.[0];
if (!englishForm) throw new Error('Could not preserve the existing English form.');

const formStart = body.indexOf('<div class="form-card" role="form"');
const formCloseMarker = '\n        </div>\n\n      </div>\n    </div>\n  </section>';
const formEnd = body.indexOf(formCloseMarker, formStart);
if (formStart < 0 || formEnd < 0) throw new Error('Could not locate the Hebrew form block.');
body = `${body.slice(0, formStart)}${englishForm}${body.slice(formEnd + '\n        </div>'.length)}`;

// Use the reviewed English strings embedded in the Hebrew source so both
// language homes keep the same sections and hierarchy.
const translatedLeaf = /<([a-z][\w:-]*)([^>]*\sdata-en="([^"]*)"[^>]*)>([\s\S]*?)<\/\1>/gi;
body = body.replace(translatedLeaf, (_match, tag, attributes, value) => `<${tag}${attributes}>${value}</${tag}>`);
body = body.replace(/<([a-z][^>]*data-aria-en="([^"]*)"[^>]*)>/gi, (match, attributes, label) => {
  const updated = /aria-label="[^"]*"/i.test(attributes)
    ? attributes.replace(/aria-label="[^"]*"/i, `aria-label="${label}"`)
    : `${attributes} aria-label="${label}"`;
  return `<${updated}>`;
});

body = body
  .replace('<body dir="rtl" class="lang-he">', '<body dir="ltr" class="lang-en">')
  .replaceAll('src="images/', 'src="/images/')
  .replaceAll('src="script.js', 'src="/script.js')
  .replaceAll('href="accessibility.html"', 'href="/accessibility.html"')
  .replaceAll('href="/knowledge/"', 'href="/en/knowledge/"')
  .replaceAll('href="/security-cameras/"', 'href="/en/security-cameras/"')
  .replaceAll('href="/alarm-systems/"', 'href="/en/alarm-systems/"')
  .replaceAll('href="/smart-home/"', 'href="/en/smart-home/"')
  .replaceAll('href="/intercom/"', 'href="/en/intercom/"')
  .replaceAll('href="/audio/"', 'href="/en/audio/"')
  .replaceAll('href="/home-cinema/"', 'href="/en/home-cinema/"')
  .replaceAll('href="/network/"', 'href="/en/network/"')
  .replaceAll('href="tel:0549019815"', 'href="tel:+972549019815"')
  .replace(/https:\/\/wa\.me\/972549019815(?:\?text=[^"]+)?/g,
    "https://wa.me/972549019815?text=Hi%2C%20I%27d%20love%20to%20hear%20about%20your%20services")
  .replaceAll('href="/privacy/"', 'href="/en/privacy/"')
  .replaceAll('href="/" class="nav__logo"', 'href="/en/" class="nav__logo"')
  .replaceAll('href="/" class="footer__logo"', 'href="/en/" class="footer__logo"')
  .replace('<button type="button" class="lang-toggle__btn is-active" id="btn-he" aria-pressed="true" lang="he">עב</button>', '<a href="/" class="lang-toggle__btn" id="btn-he" lang="he" dir="rtl">עברית</a>')
  .replace('<a class="hero__knowledge-link" href="/en/knowledge/">למדריכים במרכז הידע</a>',
    '<a class="hero__knowledge-link" href="/en/knowledge/">Browse the knowledge centre</a>\n          <p><a class="hero__knowledge-link" href="/en/property-owners-abroad/" data-cta="property_owners_abroad">Own a property in Israel and live abroad?</a></p>')
  .replace('aria-label="English version"', 'aria-label="English version" aria-current="page"')
  .replace('value="ליד חדש מהאתר - שי מערכות חכמות"', 'value="English lead - Shai Smart Systems"');

// A few source strings contain markup inside data-en or are plain list items,
// so translate them explicitly instead of relying on the leaf-element pass.
body = body
  .replace(
    'data-en="Designed for the property,<br/>not for a catalogue.">מתכננים לפי המבנה,<br/>לא לפי קטלוג.</h2>',
    'data-en="Designed for the property,<br/>not for a catalogue.">Designed for the property,<br/>not for a catalogue.</h2>',
  )
  .replace(
    'data-en="Tell us what you\'re<br/>planning or want to improve.">ספרו לנו מה אתם<br/>מתכננים או רוצים לשפר.</h2>',
    'data-en="Tell us what you\'re<br/>planning or want to improve.">Tell us what you\'re<br/>planning or want to improve.</h2>',
  )
  .replace(
    '<li>ירושלים</li><li>בית שמש</li><li>גוש עציון</li><li>אזורים נוספים לפי הפרויקט</li>',
    '<li>Jerusalem</li><li>Beit Shemesh</li><li>Gush Etzion</li><li>Other locations depending on the project</li>',
  );

const attributeTranslations = new Map([
  ['ניווט ראשי', 'Main navigation'],
  ['בחירת שפה', 'Language selection'],
  ['פתח תפריט', 'Open menu'],
  ['תפריט מובייל', 'Mobile menu'],
  ['שי מערכות חכמות, עמוד הבית', 'Shai Smart Systems, home'],
  ['שי מערכות חכמות', 'Shai Smart Systems'],
  ['מידע נוסף על התקנת מצלמות אבטחה', 'More about security camera installation'],
  ['מידע נוסף על התקנת מערכות אזעקה', 'More about alarm system installation'],
  ['מידע נוסף על תכנון והתקנת בית חכם', 'More about smart home planning and installation'],
  ['מידע נוסף על התקנת אינטרקום ובקרת כניסה', 'More about intercom and access control installation'],
  ['מידע נוסף על אודיו וקולנוע ביתי', 'More about audio and home cinema'],
  ['מידע נוסף על תקשורת ורשת', 'More about wired networks and Wi-Fi'],
  ['אזורי שירות', 'Service areas'],
  ['יתרונות', 'Why work with us'],
  ['בחירת תמונת גלריה', 'Choose a gallery image'],
  ['פתח שיחת וואטסאפ', 'Open WhatsApp'],
  ['קישורים משפטיים', 'Legal links'],
  ['כלי נגישות', 'Accessibility tools'],
  ['אפשרויות נגישות', 'Accessibility options'],
  ['פתח תפריט נגישות', 'Open accessibility menu'],
  ['סגור', 'Close'],
  ['צור קשר', 'Contact'],
]);
for (const [hebrew, english] of attributeTranslations) {
  body = body.replaceAll(`aria-label="${hebrew}"`, `aria-label="${english}"`);
}
body = body.replace(/aria-label="תמונה (\d+)"/g, 'aria-label="Image $1"');

const altTranslations = new Map([
  ['שי מערכות חכמות', 'Shai Smart Systems'],
  ['מצלמת אבטחה על וילה פרטית עם נוף הרים', 'Security camera installed on a private home'],
  ['גלאי תנועה חיצוני מותקן על קיר', 'Outdoor motion detector installed on a wall'],
  ['פתרונות אודיו, תאורה ואבטחה לעסקים', 'Audio, lighting and security systems in a commercial space'],
  ['מצלמות אבטחה ואזעקה מותקנות על פינת בניין', 'Security cameras and an alarm installed on a commercial building'],
  ['רמקולים וחיישנים חיצוניים על קיר בית', 'Outdoor speakers and sensors installed on a home'],
  ['חדר ישיבות עם מסך גדול ורמקולים', 'Meeting room with a large display and speakers'],
  ['רמקולים ומסכים מותקנים בסניף רשת פיצה', 'Speakers and displays installed in a commercial space'],
  ['אינטרקום Hikvision עם לוח קוד בכניסה', 'Hikvision intercom with a keypad at an entrance'],
  ['רמקול Denon אלחוטי בסלון', 'Denon wireless speaker in a living room'],
  ['רמקול שקוע Polk V60 בתקרת גבס', 'Polk V60 in-ceiling speaker'],
  ['רמקול תקרה לבן מכוון ליד ספוט תאורה', 'Directional white ceiling speaker beside a spotlight'],
  ['רמקול Polk V60 שקוע בתקרת צמר עץ אקוסטית', 'Polk V60 speaker in an acoustic ceiling'],
  ['זוג רמקולי חוץ שחורים על קיר אבן', 'Pair of black outdoor speakers on a stone wall'],
  ['רמקול Polk לבן מותקן בחלל מסחרי', 'White Polk speaker installed in a commercial space'],
]);
for (const [hebrew, english] of altTranslations) {
  body = body.replaceAll(`alt="${hebrew}"`, `alt="${english}"`);
}

// The English entry in the Hebrew hero is only useful on the Hebrew home.
body = body.replace(/^.*data-cta="english_home_entry".*\n/m, '');

const englishHtml = `<!DOCTYPE html>\n<html lang="en" dir="ltr">\n${head}\n${body}\n</html>\n`;
fs.writeFileSync(englishPath, englishHtml);
console.log('Generated en/index.html from the Hebrew home structure while preserving the English head and form.');
