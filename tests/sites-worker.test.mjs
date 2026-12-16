import assert from "node:assert/strict";
import test from "node:test";
import {
  addResponseHeaders,
  HTML_ROUTE_FILES,
  keepPlatformCopyOutOfIndex,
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

