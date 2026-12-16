import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import {
  addResponseHeaders,
  HTML_ROUTE_FILES,
  keepPlatformCopyOutOfIndex,
  sendLeadNotification,
  staticAssetPath
} from "../worker/index.js";

test("maps public routes to the original static files", () => {
  assert.equal(staticAssetPath("/"), "/index.html");
  assert.equal(staticAssetPath("/en/intercom/"), "/en/intercom/index.html");
  assert.equal(staticAssetPath("/accessibility"), "/accessibility.html");
  assert.equal(staticAssetPath("/onepager.html"), "/onepager.html");
});

test("maps both extensionless and .html addresses without redirects", () => {
  assert.equal(HTML_ROUTE_FILES.get("/accessibility"), "accessibility.html");
  assert.equal(HTML_ROUTE_FILES.get("/accessibility.html"), "accessibility.html");
  assert.equal(HTML_ROUTE_FILES.get("/en/intercom/"), "en/intercom/index.html");
  assert.equal(HTML_ROUTE_FILES.get("/en/intercom/index.html"), "en/intercom/index.html");
});

test("preserves the immutable cache contract for versioned CSS and JS", async () => {
  const css = addResponseHeaders(new Response("x"), "/style.css");
  const js = addResponseHeaders(new Response("x"), "/script.js");
  const contactEvents = addResponseHeaders(new Response("x"), "/contact-events.js");
  assert.equal(css.headers.get("Cache-Control"), "public, max-age=31536000, immutable");
  assert.equal(js.headers.get("Cache-Control"), "public, max-age=31536000, immutable");
  assert.equal(contactEvents.headers.get("Cache-Control"), "public, max-age=0, must-revalidate");
});

test("sets noindex on the PDF response header", () => {
  const response = addResponseHeaders(new Response("pdf"), "/onepager.pdf");
  assert.equal(response.headers.get("X-Robots-Tag"), "noindex");
});

test("keeps only the platform staging hostname out of search indexes", () => {
  const staging = keepPlatformCopyOutOfIndex(new Response("x"), "example.chatgpt.site");
  const custom = keepPlatformCopyOutOfIndex(new Response("x"), "shai-systems.com");
  assert.equal(staging.headers.get("X-Robots-Tag"), "noindex, nofollow");
  assert.equal(custom.headers.get("X-Robots-Tag"), null);
});

test("does not attempt a notification without both runtime settings", async () => {
  const result = await sendLeadNotification({}, {}, () => {
    throw new Error("fetch should not run");
  });
  assert.deepEqual(result, { status: "not_configured", error: null });
});

test("sends a structured lead to the configured HTTPS webhook", async () => {
  let request;
  const result = await sendLeadNotification({
    LEAD_NOTIFICATION_WEBHOOK_URL: "https://script.google.com/macros/s/test/exec",
    LEAD_NOTIFICATION_WEBHOOK_TOKEN: "test-token"
  }, {
    id: "marked-test-id",
    created_at: "2026-12-16T12:00:00.000Z",
    language: "he",
    full_name: "בדיקת מעבר",
    phone: "0500000000",
    email: "test@example.com",
    service: "בדיקה",
    message: "marked test",
    source_url: "https://example.chatgpt.site/"
  }, async (url, options) => {
    request = { url, options, body: JSON.parse(options.body) };
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  });

  assert.equal(result.status, "sent");
  assert.equal(request.url, "https://script.google.com/macros/s/test/exec");
  assert.equal(request.options.method, "POST");
  assert.equal(request.body.token, "test-token");
  assert.equal(request.body.lead.id, "marked-test-id");
});

test("records a webhook-level rejection as a notification failure", async () => {
  const result = await sendLeadNotification({
    LEAD_NOTIFICATION_WEBHOOK_URL: "https://script.google.com/macros/s/test/exec",
    LEAD_NOTIFICATION_WEBHOOK_TOKEN: "test-token"
  }, {}, async () => new Response(JSON.stringify({ ok: false, error: "unauthorized" }), { status: 200 }));

  assert.equal(result.status, "failed");
  assert.match(result.error, /unauthorized/);
});

test("refuses a non-HTTPS notification endpoint", async () => {
  const result = await sendLeadNotification({
    LEAD_NOTIFICATION_WEBHOOK_URL: "http://example.com/notify",
    LEAD_NOTIFICATION_WEBHOOK_TOKEN: "test-token"
  }, {}, () => {
    throw new Error("fetch should not run");
  });

  assert.equal(result.status, "failed");
  assert.match(result.error, /HTTPS/);
});

test("Apps Script rejects unauthenticated requests and uses its fixed recipient", () => {
  const sent = [];
  const context = {
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: key => key === "WEBHOOK_TOKEN" ? "server-secret" : null })
    },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: body => ({ setMimeType: () => ({ body }) })
    },
    MailApp: { sendEmail: (...args) => sent.push(args) }
  };
  runInNewContext(readFileSync(new URL("../integrations/google-apps-script/Code.gs", import.meta.url), "utf8"), context);

  const lead = { id: "test-id", fullName: "[SITE-TEST]", phone: "0500000000", recipient: "other@example.com" };
  const rejected = context.doPost({ postData: { contents: JSON.stringify({ token: "wrong", lead }) } });
  assert.equal(JSON.parse(rejected.body).error, "unauthorized");
  assert.equal(sent.length, 0);

  const accepted = context.doPost({ postData: { contents: JSON.stringify({ token: "server-secret", lead }) } });
  assert.equal(JSON.parse(accepted.body).ok, true);
  assert.equal(sent.length, 1);
  assert.equal(sent[0][0], "shaisystems5@gmail.com");
});

