// Tells Bing, Yandex and other IndexNow engines that the pages changed.
// Run after a deploy is live: npm run indexnow
import { readFileSync } from 'node:fs';

const key = '0dc938f1b99c18aa636a76fdc1bf3886'; // public by design: served at /<key>.txt
const urlList = [...readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'codelot.uk', key, urlList }),
});
console.log(res.status, res.statusText, urlList.join(' '));
if (!res.ok) process.exit(1);
