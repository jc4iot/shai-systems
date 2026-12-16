# Netlify to ChatGPT Sites migration runbook

Last updated: 2026-12-16 (Asia/Jerusalem)

## Scope and source of truth

- Production domain remains `shai-systems.com`.
- Existing repository remains the source of truth.
- Migration branch: `codex/migrate-to-chatgpt-sites-20261216`.
- Baseline commit inspected against the live Netlify site: `eda8bd9d4f3235e57b20a68dd56b57d94584d5cc`.
- The Sites source/version record stores the exact full commit SHA deployed. A Git merge by itself does not publish to Sites.
- The knowledge centre is not included. The deploy allowlist in `scripts/build-sites.mjs` contains only the existing public site, assets and one-pager.

## Existing production baseline

- Hosting: Netlify site `aa3e14a2-026e-4089-aa2a-6f4fb2105e8e` (`fastidious-peony-fc4049`).
- Build: no compilation; Netlify publishes the repository root with `netlify deploy --prod --dir . --site aa3e14a2-026e-4089-aa2a-6f4fb2105e8e`.
- Forms: Formspree form `mbdepngj` from both Hebrew and English forms.
- Live CSS, JavaScript, sitemap and robots files were byte-identical to the baseline repository. Netlify rewrites `.html` links to pretty URLs in served HTML.
- Netlify dependencies retained for rollback: security/cache headers, `www` redirect, `?lang=en` redirect, eight UTM redirects and the original Formspree delivery path.

### Public routes

The following return the same status on Netlify and the Sites candidate:

- `/`, `/en/`
- `/security-cameras/`, `/en/security-cameras/`
- `/smart-home/`, `/en/smart-home/`
- `/alarm-systems/`, `/en/alarm-systems/`
- `/intercom/`, `/en/intercom/`
- `/accessibility`, `/accessibility.html`
- `/onepager`, `/onepager.html`, `/onepager.pdf`
- `/sitemap.xml`, `/robots.txt`
- unknown routes return the existing `404.html` with status 404

Redirects preserved with their existing status and destination path/query:

- `/?lang=en` -> `/en/?lang=en` (301)
- `/wa-private`, `/wa-pro`, `/mail-private`, `/mail-pro`
- `/ig-private`, `/ig-pro`, `/fb-private`, `/fb-pro` (302)
- `www.shai-systems.com/*` -> `https://shai-systems.com/*` (301)

## DNS snapshot and rollback

Authoritative records captured from `dns1.p01.nsone.net` before any change:

| Name | Type | TTL | Value |
| --- | --- | ---: | --- |
| `shai-systems.com` | A | 120 | `35.157.26.135` |
| `shai-systems.com` | A | 120 | `63.176.8.218` |
| `www.shai-systems.com` | A | 120 | `35.157.26.135` |
| `www.shai-systems.com` | A | 120 | `63.176.8.218` |

Nameservers remain unchanged:

- `dns1.p01.nsone.net`
- `dns2.p01.nsone.net`
- `dns3.p01.nsone.net`
- `dns4.p01.nsone.net`

No apex MX, apex TXT, apex AAAA, `www` CNAME or `_dmarc` record was returned at capture time. Do not change mail-related records during the web cutover.

Rollback is to restore the four A records above, wait for authoritative/recursive DNS to return the Netlify addresses, then verify `/`, `/en/intercom/` and a marked Formspree test. Netlify and Formspree must remain enabled until separately approved for retirement.

## ChatGPT Sites candidate

- Sites project: `appgprj_6b225305d5c48191ad6bd313f5c50ecd`.
- Candidate URL: `https://shai-systems-migration-staging.yc250290.chatgpt.site`.
- Candidate runtime commit: `4fea6a1b6d73f6a49ef90bc79d36ae32e734fcc9`.
- Candidate Sites version: 8 (`appgprj_6b225305d5c48191ad6bd313f5c50ecd~appgver_eecebcfc4648819191b1784b7fbd753f`).
- Candidate artifact SHA-256: `1bafff5c7f5bbea4af8bacc3a11e1ad5feba2a0fae985119ef2b754d15ebe15c`.
- Hosting provider: Sites Cloudflare Worker with D1 binding `DB`.
- The platform candidate is public only for QA and receives `X-Robots-Tag: noindex, nofollow`. That header is hostname-scoped and is not emitted on `shai-systems.com`.
- Build commands: `npm test` and `npm run build`.
- Deployment output: `dist/server/index.js`, `dist/client/_site_assets/` and `dist/.openai/hosting.json`.

The Worker preserves the existing routes, redirects, cache headers and security headers. Static files are stored under an internal deploy prefix so Sites cannot bypass the compatibility routing.

## Lead handling

The public forms keep their fields, appearance and success/error behaviour. Their infrastructure endpoint is now same-origin `POST /api/leads`.

Processing order:

1. Enforce request-size and same-origin checks.
2. Apply honeypot, field validation and hourly hashed-client rate limiting.
3. Insert the lead into D1.
4. Attempt the email notification.
5. Record `sent`, `failed` or `not_configured` without deleting the lead.
6. Return success after durable storage even if notification delivery fails.

D1 tables: `leads` and `lead_rate_limits`. The owner can inspect them through Sites database tools. CSV export is available at `/api/admin/leads.csv` only to the comma-separated ChatGPT identities in `LEADS_ADMIN_EMAILS`; anonymous users are sent through Sign in with ChatGPT and unauthorized identities receive 403.

Runtime key names (values are never committed):

- `LEAD_HASH_SALT` (secret)
- `LEADS_ADMIN_EMAILS`
- `LEAD_NOTIFICATION_WEBHOOK_URL`
- `LEAD_NOTIFICATION_WEBHOOK_TOKEN` (secret)

The Sites notification transport is a standalone Google Apps Script owned by `shaisystems5@gmail.com`. It uses the account's `MailApp` capability to send to the same Gmail address after the D1 insert succeeds. The endpoint is protected by a long random runtime-only token; no mail-domain DNS records and no third-party mail vendor are required. A relay or Gmail failure is recorded on the D1 row and does not lose or reject the stored lead.

The Apps Script source and repeatable setup instructions are committed under `integrations/google-apps-script/`. Its deployment URL, shared token and script properties are runtime configuration and are never committed. The deployed script currently reads `LEAD_NOTIFICATION_TO` from its script properties, fixed to `shaisystems5@gmail.com`; the repository source uses the same fixed address directly. Neither version accepts a recipient from the request.

Formspree is not part of the new Sites request path. It remains enabled and unchanged for the still-live Netlify copy and for rollback until the user separately approves retirement.

Historical leads remain in the existing Formspree account. Export them from the Formspree submissions dashboard before that service is ever disconnected. The migration does not delete or move them automatically.

## Prepared custom domains

Both domains are attached to the Sites project. All four validation records below were added to the Netlify-managed DNS zone and verified against public DNS and the authoritative Netlify name servers on 2026-12-16. Sites now reports `provider_status: active` for both the apex and `www`; overall domain status remains `pending` and SSL remains `pending_validation` while the live A/CNAME traffic records still point to Netlify.

Validation records currently present while the existing traffic records continue serving Netlify:

| Name | Type | Value |
| --- | --- | --- |
| `_openai-site-verification.shai-systems.com` | TXT | `openai-site-verification=dzcjXZfvdU9lLYstCW5IqoE_VoQSFTIltzwh7XFi-mc` |
| `_cf-custom-hostname.shai-systems.com` | TXT | `67897373-64ef-404b-ac6d-dbb8272ef2ff` |
| `_openai-site-verification.www.shai-systems.com` | TXT | `openai-site-verification=Vyx1RNaA5b0Usbg3-G8tpZoKZL6717H6J2eHBpHV4Qg` |
| `_cf-custom-hostname.www.shai-systems.com` | TXT | `412405db-bf0f-47de-bf94-eca85e8ab630` |

The live cutover records required to route traffic to Sites and complete HTTPS provisioning are:

| Name | Type | Value |
| --- | --- | --- |
| `shai-systems.com` | A | `162.159.143.30` |
| `shai-systems.com` | A | `172.66.3.26` |
| `www.shai-systems.com` | CNAME | `custom-domains.chatgpt.site.` |

At cutover, replace only the four existing web A records. Leave NS and any mail-related records untouched. During the 120-second TTL transition, old resolvers continue reaching Netlify/Formspree while new resolvers reach Sites/D1.

## Verification record

- Unit tests cover public route mapping, `.html` compatibility, immutable CSS/JS caching, PDF noindex and staging-only noindex.
- Candidate build succeeds without external dependencies.
- HTTP comparison covers all content routes, legacy `.html` routes, 404, sitemap, robots, PDF, language redirect and all UTM redirects.
- SEO comparison checks title, description, canonical, hreflang, JSON-LD, visible text and links for all ten Hebrew/English content routes.
- Two marked test leads were stored in D1 (Hebrew and English). Negative tests returned 422 for invalid phone, a non-storing success for the honeypot and 403 for cross-origin submission.
- Earlier marked Formspree experiments are retained in D1/audit history but are not accepted as proof for the replacement flow.
- 2026-12-16 notification work: Sites version 8 sends only to the authenticated Apps Script webhook after the D1 insert, and preserves a stored lead if notification bookkeeping fails. Targeted tests (10/10) and the Sites build passed. The `FORMSPREE_FORM_ID` staging setting was removed; the staged Worker, form code and runtime settings have no Formspree path. The version 8 response retains `X-Robots-Tag: noindex, nofollow`. An earlier `[SITE-TEST]` POST before webhook configuration stored one D1 row (`f1c00660-98c1-465e-a935-cf086d2a348d`) with `not_configured`.
- The Google Web app was deployed as version 1 with `MailApp` authorization and a script-only token; the destination is `shaisystems5@gmail.com`. Sites version 8 was deployed again with environment revision 5. A fresh `[SITE-TEST] Apps Script 20261216` submission through the English staging form showed success. D1 contains exactly one matching row (`4d1b7cbf-23b8-4ccd-b342-6566ff4b3235`), `notification_status=sent`, no notification error, and `notified_at=2026-12-16T20:05:18.050Z`. The email with subject `New website lead - Shai Smart Systems`, the same lead ID and test details was observed in the target Gmail inbox. The staging lead-and-mail gate is verified; live-domain cutover remains separate.
- Direct pre-cutover HTTP requests to the Sites targets for both custom hosts return a redirect to the corresponding HTTPS URL. Direct TLS handshakes still fail while Sites reports `ssl_status: pending_validation`; the A/CNAME cutover and subsequent certificate issuance must be verified before declaring HTTPS ready.
- Headless Chrome screenshots were captured for `/` and `/en/intercom/` at 1440x1200 and 390x844. Each Sites screenshot was byte-identical (matching SHA-256) to the corresponding live Netlify screenshot.
- Search Console live inspection has not been performed because no Search Console connector/browser session was available. Direct crawlability checks cover robots, sitemap, status codes and production SEO tags.

## Cutover gate

Do not change DNS until all of the following are true:

1. A marked staging lead is stored and its Apps-Script-delivered email is confirmed received in `shaisystems5@gmail.com`.
2. Sites returns the exact custom-domain DNS records for both apex and `www`.
3. The user approves one consolidated live-cutover request containing Sites DNS values and the rollback values above.
4. The candidate commit and Sites version are recorded in the handoff.

After DNS change, verify the real domain is served by Sites, HTTPS is valid, the route/SEO comparison passes on the real domain, and a marked real-domain lead is both stored and delivered by email. Roll back immediately for a critical rendering, crawlability or lead-capture failure.

