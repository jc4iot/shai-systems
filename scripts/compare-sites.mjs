import process from "node:process";

const [liveBase = "https://shai-systems.com", candidateBase] = process.argv.slice(2);
if (!candidateBase) {
  console.error("Usage: node scripts/compare-sites.mjs LIVE_BASE CANDIDATE_BASE");
  process.exit(64);
}

const contentRoutes = [
  "/",
  "/en/",
  "/security-cameras/",
  "/en/security-cameras/",
  "/smart-home/",
  "/en/smart-home/",
  "/alarm-systems/",
  "/en/alarm-systems/",
  "/intercom/",
  "/en/intercom/"
];

const statusRoutes = [
  ...contentRoutes,
  "/accessibility",
  "/accessibility.html",
  "/onepager",
  "/onepager.html",
  "/sitemap.xml",
  "/robots.txt",
  "/onepager.pdf",
  "/does-not-exist"
];

const redirectRoutes = [
  "/?lang=en",
  "/wa-private",
  "/wa-pro",
  "/mail-private",
  "/mail-pro",
  "/ig-private",
  "/ig-pro",
  "/fb-private",
  "/fb-pro"
];

const failures = [];
const report = { status: [], redirects: [], seo: [] };

function locationPath(value, base) {
  if (!value) return null;
  const url = new URL(value, base);
  return `${url.pathname}${url.search}`;
}

function match(html, pattern) {
  return html.match(pattern)?.[1]?.trim() ?? null;
}

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([:\w-]+)\s*=\s*(["'])(.*?)\2/gs)].map(([, name, , value]) => [name.toLowerCase(), value])
  );
}

function links(html) {
  return [...html.matchAll(/<a\b[^>]*>/gi)]
    .map(match => attributes(match[0]).href)
    .filter(Boolean)
    .sort();
}

function textContent(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function seoSnapshot(html) {
  const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(result => attributes(result[0]));
  const description = tags.find(tag => tag.name === "description")?.content ?? null;
  const canonical = tags.find(tag => tag.rel === "canonical")?.href ?? null;
  const hreflang = tags
    .filter(tag => tag.rel === "alternate" && tag.hreflang)
    .map(tag => `${tag.hreflang}:${tag.href}`)
    .sort();
  const structuredData = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map(result => JSON.stringify(JSON.parse(result[1])))
    .sort();
  return {
    title: match(html, /<title>([\s\S]*?)<\/title>/i),
    description,
    canonical,
    hreflang,
    structuredData,
    text: textContent(html),
    links: links(html)
  };
}

for (const path of statusRoutes) {
  const [live, candidate] = await Promise.all([
    fetch(new URL(path, liveBase), { redirect: "manual" }),
    fetch(new URL(path, candidateBase), { redirect: "manual" })
  ]);
  const same = live.status === candidate.status;
  report.status.push({ path, live: live.status, candidate: candidate.status, same });
  if (!same) failures.push(`status ${path}: ${live.status} != ${candidate.status}`);
}

for (const path of redirectRoutes) {
  const [live, candidate] = await Promise.all([
    fetch(new URL(path, liveBase), { redirect: "manual" }),
    fetch(new URL(path, candidateBase), { redirect: "manual" })
  ]);
  const liveLocation = locationPath(live.headers.get("location"), liveBase);
  const candidateLocation = locationPath(candidate.headers.get("location"), candidateBase);
  const same = live.status === candidate.status && liveLocation === candidateLocation;
  report.redirects.push({
    path,
    live: { status: live.status, location: liveLocation },
    candidate: { status: candidate.status, location: candidateLocation },
    same
  });
  if (!same) failures.push(`redirect ${path}: ${live.status} ${liveLocation} != ${candidate.status} ${candidateLocation}`);
}

for (const path of contentRoutes) {
  const [liveResponse, candidateResponse] = await Promise.all([
    fetch(new URL(path, liveBase)),
    fetch(new URL(path, candidateBase))
  ]);
  const [liveHtml, candidateHtml] = await Promise.all([liveResponse.text(), candidateResponse.text()]);
  const live = seoSnapshot(liveHtml);
  const candidate = seoSnapshot(candidateHtml);
  const checks = {
    title: live.title === candidate.title,
    description: live.description === candidate.description,
    canonical: live.canonical === candidate.canonical,
    hreflang: JSON.stringify(live.hreflang) === JSON.stringify(candidate.hreflang),
    structuredData: JSON.stringify(live.structuredData) === JSON.stringify(candidate.structuredData),
    visibleText: live.text === candidate.text,
    links: JSON.stringify(live.links) === JSON.stringify(candidate.links)
  };
  const linkDelta = checks.links ? undefined : {
    onlyLive: live.links.filter(link => !candidate.links.includes(link)),
    onlyCandidate: candidate.links.filter(link => !live.links.includes(link))
  };
  report.seo.push({ path, checks, ...(linkDelta ? { linkDelta } : {}) });
  for (const [check, same] of Object.entries(checks)) {
    if (!same) failures.push(`${check} ${path}`);
  }
}

console.log(JSON.stringify({ ok: failures.length === 0, failures, report }, null, 2));
process.exitCode = failures.length ? 1 : 0;

