const SECURITY_HEADERS = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
};

// Replaced with the source HTML at build time. Serving HTML directly avoids
// provider-level pretty-URL redirects and preserves the existing status codes.
const HTML_DOCUMENTS = null;

const HTML_ROUTE_FILES = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/404.html", "404.html"],
  ["/accessibility", "accessibility.html"],
  ["/accessibility.html", "accessibility.html"],
  ["/onepager", "onepager.html"],
  ["/onepager.html", "onepager.html"],
  ["/alarm-systems/", "alarm-systems/index.html"],
  ["/alarm-systems/index.html", "alarm-systems/index.html"],
  ["/intercom/", "intercom/index.html"],
  ["/intercom/index.html", "intercom/index.html"],
  ["/security-cameras/", "security-cameras/index.html"],
  ["/security-cameras/index.html", "security-cameras/index.html"],
  ["/smart-home/", "smart-home/index.html"],
  ["/smart-home/index.html", "smart-home/index.html"],
  ["/en/", "en/index.html"],
  ["/en/index.html", "en/index.html"],
  ["/en/alarm-systems/", "en/alarm-systems/index.html"],
  ["/en/alarm-systems/index.html", "en/alarm-systems/index.html"],
  ["/en/intercom/", "en/intercom/index.html"],
  ["/en/intercom/index.html", "en/intercom/index.html"],
  ["/en/security-cameras/", "en/security-cameras/index.html"],
  ["/en/security-cameras/index.html", "en/security-cameras/index.html"],
  ["/en/smart-home/", "en/smart-home/index.html"],
  ["/en/smart-home/index.html", "en/smart-home/index.html"]
]);

const TRACKING_REDIRECTS = new Map([
  ["/wa-private", "/?utm_source=whatsapp&utm_medium=messaging&utm_campaign=private"],
  ["/wa-pro", "/?utm_source=whatsapp&utm_medium=messaging&utm_campaign=professional"],
  ["/mail-private", "/?utm_source=email&utm_medium=email&utm_campaign=private"],
  ["/mail-pro", "/?utm_source=email&utm_medium=email&utm_campaign=professional"],
  ["/ig-private", "/?utm_source=instagram&utm_medium=social&utm_campaign=private"],
  ["/ig-pro", "/?utm_source=instagram&utm_medium=social&utm_campaign=professional"],
  ["/fb-private", "/?utm_source=facebook&utm_medium=social&utm_campaign=private"],
  ["/fb-pro", "/?utm_source=facebook&utm_medium=social&utm_campaign=professional"]
]);

const ALLOWED_FIELDS = {
  name: ["שם", "Full Name"],
  phone: ["טלפון", "Phone"],
  email: ["אימייל", "Email"],
  service: ["סוג שירות", "Service"],
  message: ["הודעה", "Project details", "Message"],
  consent: ["privacy", "Consent"]
};

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      ...SECURITY_HEADERS,
      ...extraHeaders
    }
  });
}

function addResponseHeaders(response, pathname) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }

  if (pathname === "/style.css" || pathname === "/script.js") {
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
  } else if (pathname.startsWith("/images/")) {
    headers.set("Cache-Control", "public, max-age=2592000");
  } else {
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  }

  if (pathname === "/onepager.pdf") headers.set("X-Robots-Tag", "noindex");
  return new Response(response.body, { status: response.status, headers });
}

function keepPlatformCopyOutOfIndex(response, hostname) {
  if (!hostname.endsWith(".chatgpt.site")) return response;
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, { status: response.status, headers });
}

function formValue(form, names) {
  for (const name of names) {
    const value = form.get(name);
    if (typeof value === "string") return value.trim();
  }
  return "";
}

function isValidEmail(value) {
  return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, "");
  return /^[\d\s+()\-]{7,24}$/.test(value) && digits.length >= 7 && digits.length <= 15;
}

function csvCell(value) {
  const text = value == null ? "" : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}

async function enforceRateLimit(request, env, now) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const agent = request.headers.get("User-Agent") || "unknown";
  const salt = env.LEAD_HASH_SALT || "shai-systems-sites-rate-limit";
  const fingerprint = await sha256(`${salt}:${ip}:${agent.slice(0, 180)}`);
  const bucket = now.toISOString().slice(0, 13);

  await env.DB.prepare(
    `INSERT INTO lead_rate_limits (fingerprint, bucket, count, updated_at)
     VALUES (?, ?, 1, ?)
     ON CONFLICT(fingerprint, bucket)
     DO UPDATE SET count = count + 1, updated_at = excluded.updated_at`
  ).bind(fingerprint, bucket, now.toISOString()).run();

  const row = await env.DB.prepare(
    "SELECT count FROM lead_rate_limits WHERE fingerprint = ? AND bucket = ?"
  ).bind(fingerprint, bucket).first();

  return { fingerprint, allowed: Number(row?.count || 0) <= 5 };
}

async function sendLeadNotification(env, lead, fetchImpl = fetch) {
  const webhookUrl = String(env.LEAD_NOTIFICATION_WEBHOOK_URL || "").trim();
  const webhookToken = String(env.LEAD_NOTIFICATION_WEBHOOK_TOKEN || "").trim();
  if (!webhookUrl || !webhookToken) {
    return { status: "not_configured", error: null };
  }

  try {
    const parsedUrl = new URL(webhookUrl);
    if (parsedUrl.protocol !== "https:") {
      return { status: "failed", error: "Notification webhook must use HTTPS" };
    }

    const response = await fetchImpl(parsedUrl.toString(), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify({
        token: webhookToken,
        lead: {
          id: lead.id,
          createdAt: lead.created_at,
          language: lead.language,
          fullName: lead.full_name,
          phone: lead.phone,
          email: lead.email || "",
          service: lead.service || "",
          message: lead.message || "",
          sourceUrl: lead.source_url || ""
        }
      })
    });

    const detail = (await response.text()).slice(0, 300);
    if (!response.ok) {
      return { status: "failed", error: `HTTP ${response.status}: ${detail}` };
    }

    let result;
    try {
      result = JSON.parse(detail);
    } catch {
      return { status: "failed", error: "Notification webhook returned invalid JSON" };
    }
    if (result?.ok !== true) {
      return { status: "failed", error: `Notification rejected: ${detail}` };
    }
    return { status: "sent", error: null };
  } catch (error) {
    return { status: "failed", error: String(error?.message || error).slice(0, 300) };
  }
}

async function handleLead(request, env) {
  if (!env.DB) return json({ ok: false, error: "storage_unavailable" }, 503);

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > 64_000) return json({ ok: false, error: "request_too_large" }, 413);

  const origin = request.headers.get("Origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return json({ ok: false, error: "origin_rejected" }, 403);
      }
    } catch {
      return json({ ok: false, error: "origin_rejected" }, 403);
    }
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "invalid_form" }, 400);
  }

  if (formValue(form, ["_gotcha"])) return json({ ok: true }, 200);

  const fullName = formValue(form, ALLOWED_FIELDS.name);
  const phone = formValue(form, ALLOWED_FIELDS.phone);
  const email = formValue(form, ALLOWED_FIELDS.email);
  const service = formValue(form, ALLOWED_FIELDS.service);
  const message = formValue(form, ALLOWED_FIELDS.message);
  const consent = formValue(form, ALLOWED_FIELDS.consent);

  if (fullName.length < 2 || fullName.length > 100) {
    return json({ ok: false, error: "invalid_name" }, 422);
  }
  if (!isValidPhone(phone)) return json({ ok: false, error: "invalid_phone" }, 422);
  if (!isValidEmail(email) || email.length > 254) {
    return json({ ok: false, error: "invalid_email" }, 422);
  }
  if (service.length > 120 || message.length > 3000) {
    return json({ ok: false, error: "invalid_field_length" }, 422);
  }
  if (!consent) return json({ ok: false, error: "consent_required" }, 422);

  const now = new Date();
  const rate = await enforceRateLimit(request, env, now);
  if (!rate.allowed) return json({ ok: false, error: "rate_limited" }, 429, { "Retry-After": "3600" });

  const referer = request.headers.get("Referer") || "";
  const language = referer.includes("/en/") || form.has("Full Name") ? "en" : "he";
  const lead = {
    id: crypto.randomUUID(),
    created_at: now.toISOString(),
    language,
    full_name: fullName,
    phone,
    email: email || null,
    service: service || null,
    message: message || null,
    source_url: referer.slice(0, 500) || null,
    user_agent: (request.headers.get("User-Agent") || "").slice(0, 500) || null,
    ip_hash: rate.fingerprint
  };

  await env.DB.prepare(
    `INSERT INTO leads (
      id, created_at, language, full_name, phone, email, service, message,
      consent, source_url, user_agent, ip_hash, notification_status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, 'pending')`
  ).bind(
    lead.id, lead.created_at, lead.language, lead.full_name, lead.phone,
    lead.email, lead.service, lead.message, lead.source_url, lead.user_agent,
    lead.ip_hash
  ).run();

  const notification = await sendLeadNotification(env, lead);
  try {
    await env.DB.prepare(
      `UPDATE leads
       SET notification_status = ?, notification_error = ?, notified_at = ?
       WHERE id = ?`
    ).bind(
      notification.status,
      notification.error,
      notification.status === "sent" ? new Date().toISOString() : null,
      lead.id
    ).run();
  } catch {
    // The lead is already durable. A notification bookkeeping failure must not
    // turn a stored submission into a visitor-facing error.
  }

  return json({ ok: true, id: lead.id }, 201);
}

async function exportLeads(request, env) {
  if (!env.DB) return new Response("Storage unavailable", { status: 503 });
  const email = (request.headers.get("oai-authenticated-user-email") || "").toLowerCase();
  const allowed = String(env.LEADS_ADMIN_EMAILS || "")
    .split(",")
    .map(value => value.trim().toLowerCase())
    .filter(Boolean);

  if (!email) {
    const returnTo = new URL(request.url).pathname;
    return Response.redirect(new URL(`/signin-with-chatgpt?return_to=${encodeURIComponent(returnTo)}`, request.url), 302);
  }
  if (!allowed.includes(email)) return new Response("Forbidden", { status: 403 });

  const result = await env.DB.prepare(
    `SELECT id, created_at, language, full_name, phone, email, service, message,
            source_url, notification_status, notification_error, notified_at
     FROM leads ORDER BY created_at DESC LIMIT 10000`
  ).all();
  const columns = [
    "id", "created_at", "language", "full_name", "phone", "email", "service",
    "message", "source_url", "notification_status", "notification_error", "notified_at"
  ];
  const rows = [columns.join(",")];
  for (const row of result.results || []) {
    rows.push(columns.map(column => csvCell(row[column])).join(","));
  }

  return new Response(`\ufeff${rows.join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="shai-systems-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
      ...SECURITY_HEADERS
    }
  });
}

function staticAssetPath(pathname) {
  if (pathname === "/") return "/index.html";
  if (pathname.endsWith("/")) return `${pathname}index.html`;
  if (pathname === "/accessibility") return "/accessibility.html";
  if (pathname === "/onepager") return "/onepager.html";
  return pathname;
}

function htmlResponse(pathname, status = 200) {
  const file = HTML_ROUTE_FILES.get(pathname);
  const html = file && HTML_DOCUMENTS?.[file];
  if (html == null) return null;
  return addResponseHeaders(new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=UTF-8" }
  }), pathname);
}

async function serveStatic(request, env, pathname) {
  const directHtml = htmlResponse(pathname);
  if (directHtml) return directHtml;

  if (!env.ASSETS?.fetch) {
    return new Response("Static asset binding unavailable", { status: 503, headers: SECURITY_HEADERS });
  }

  const assetUrl = new URL(request.url);
  assetUrl.pathname = `/_site_assets${staticAssetPath(pathname)}`;
  let response = await env.ASSETS.fetch(new Request(assetUrl, request));
  if (response.status === 404) {
    return htmlResponse("/404.html", 404);
  }
  return addResponseHeaders(response, pathname);
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === "www.shai-systems.com") {
      url.hostname = "shai-systems.com";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/" && url.searchParams.get("lang") === "en") {
      url.pathname = "/en/";
      return Response.redirect(url.toString(), 301);
    }

    const tracked = TRACKING_REDIRECTS.get(url.pathname);
    if (tracked) return Response.redirect(new URL(tracked, url), 302);

    if (url.pathname === "/api/leads" && request.method === "POST") {
      return handleLead(request, env);
    }
    if (url.pathname === "/api/admin/leads.csv" && request.method === "GET") {
      return exportLeads(request, env);
    }
    if (url.pathname.startsWith("/api/")) return json({ ok: false, error: "not_found" }, 404);

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD", ...SECURITY_HEADERS } });
    }
    return keepPlatformCopyOutOfIndex(
      await serveStatic(request, env, url.pathname),
      url.hostname
    );
  }
};

export {
  addResponseHeaders,
  HTML_ROUTE_FILES,
  keepPlatformCopyOutOfIndex,
  sendLeadNotification,
  staticAssetPath
};
export default worker;

