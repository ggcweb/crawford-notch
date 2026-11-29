/**
 * Tell Bing (and the other IndexNow engines: Yandex, Seznam, Naver) that the
 * site's pages changed. Run after a deploy: `npm run indexnow`.
 * Free, no account: ownership is proven by the key file in /public.
 */
const KEY = "8db781b6a9984d9b803e1584b5c414f9";
const HOST = "crawfordnotchcamping.com";

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 400) process.exit(1);
