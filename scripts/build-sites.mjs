import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");
const client = resolve(output, "client");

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

await rm(output, { recursive: true, force: true });
await mkdir(client, { recursive: true });
await mkdir(resolve(output, "server"), { recursive: true });
await mkdir(resolve(output, ".openai"), { recursive: true });

for (const entry of publicEntries) {
  await cp(resolve(root, entry), resolve(client, entry), { recursive: true });
}

await cp(resolve(root, "worker/index.js"), resolve(output, "server/index.js"));
await cp(
  resolve(root, ".openai/hosting.json"),
  resolve(output, ".openai/hosting.json")
);

console.log(`Built ${publicEntries.length} public entries for ChatGPT Sites.`);

