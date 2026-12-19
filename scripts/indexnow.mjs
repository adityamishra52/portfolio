// Tells Bing and the other IndexNow search engines which pages changed (Google does not use IndexNow).
// Run by hand after a deploy is live: npm run indexnow
import { readFileSync } from "node:fs";

const host = "aditaya-portfolio.vercel.app";
const key = "6460be9902aecb8cb946503a624f8af1"; // Public by design: the same value is served at /6460be9902aecb8cb946503a624f8af1.txt
const keyLocation = `https://${host}/${key}.txt`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) {
  console.error(`The key file is not live yet at ${keyLocation}. Deploy first.`);
  process.exit(1);
}

const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
console.log(`IndexNow answered ${response.status} for ${urlList.length} pages (200 or 202 means accepted).`);
process.exit(response.ok ? 0 : 1);
