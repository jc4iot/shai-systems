import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");
// Keep deploy assets under an internal prefix so Sites does not serve them
// before the Worker can apply the legacy redirects, headers and status codes.
const client = resolve(output, "client", "_site_assets");

const publicEntries = [
  "index.html",
  "404.html",
  "accessibility.html",
  "onepager.html",
  "onepager.pdf",
  "robots.txt",
  "sitemap.xml",
  "style.css",
  "script.js",
  "contact-events.js",
  "favicon-16.png",
  "favicon-32.png",
  "apple-touch-icon.png",
  "images",
  "fonts",
  "alarm-systems",
  "intercom",
  "security-cameras",
  "smart-home",
  "en"
];

const htmlFiles = [
  "index.html",
  "404.html",
  "accessibility.html",
  "onepager.html",
  "alarm-systems/index.html",
  "intercom/index.html",
  "security-cameras/index.html",
  "smart-home/index.html",
  "en/index.html",
  "en/alarm-systems/index.html",
  "en/intercom/index.html",
  "en/security-cameras/index.html",
  "en/smart-home/index.html"
];

// Keep the generated directories in place. OneDrive can briefly lock empty
// directories on Windows; every authored artifact below is overwritten.
await mkdir(client, { recursive: true });
await mkdir(resolve(output, "server"), { recursive: true });
await mkdir(resolve(output, ".openai"), { recursive: true });

for (const entry of publicEntries) {
  await cp(resolve(root, entry), resolve(client, entry), { recursive: true });
}

const htmlDocuments = Object.fromEntries(
  await Promise.all(
    htmlFiles.map(async file => [file, await readFile(resolve(root, file), "utf8")])
  )
);
const workerSource = await readFile(resolve(root, "worker/index.js"), "utf8");
const embeddedWorker = workerSource.replace(
  "const HTML_DOCUMENTS = null;",
  `const HTML_DOCUMENTS = ${JSON.stringify(htmlDocuments)};`
);
if (embeddedWorker === workerSource) {
  throw new Error("Worker HTML embedding marker is missing.");
}
await writeFile(resolve(output, "server/index.js"), embeddedWorker);
await cp(
  resolve(root, ".openai/hosting.json"),
  resolve(output, ".openai/hosting.json")
);

console.log(`Built ${publicEntries.length} public entries for ChatGPT Sites.`);

