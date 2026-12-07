#!/usr/bin/env node
/**
 * IndexNow ping: tells Bing (and Yandex, Seznam, Naver, which share the
 * protocol) that pages changed, so they re-crawl now instead of whenever.
 *
 * Run AFTER a publish is live (the key file must be reachable on the site):
 *   node scripts/indexnow.mjs /locations/pacific-beach /blog/some-post
 *   node scripts/indexnow.mjs --all        # every URL in the live sitemap
 *
 * Key file: public/<KEY>.txt (served at https://mondaymorning-af.com/<KEY>.txt).
 * Only submit pages that actually changed; --all is for big site-wide changes.
 */
const HOST = "mondaymorning-af.com";
const SITE = `https://${HOST}`;
const KEY = "073b0d496b8caaabfbb4b1859cb3dfd8";

async function main() {
  const args = process.argv.slice(2);
  if (!args.length) {
    console.error("Usage: node scripts/indexnow.mjs <path-or-url> ... | --all");
    process.exit(1);
  }

  let urls;
  if (args.includes("--all")) {
    const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  } else {
    urls = args.map((a) => (a.startsWith("http") ? a : `${SITE}${a.startsWith("/") ? a : `/${a}`}`));
  }
  urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
  if (!urls.length) throw new Error("No URLs on " + HOST);

  // Make sure the key file is live first, or the ping is rejected (403).
  const keyRes = await fetch(`${SITE}/${KEY}.txt`, { cache: "no-store" });
  const keyText = (await keyRes.text()).trim();
  if (!keyRes.ok || keyText !== KEY) {
    throw new Error(`Key file not live yet at ${SITE}/${KEY}.txt (publish first)`);
  }

  // IndexNow accepts up to 10,000 URLs per request.
  for (let i = 0; i < urls.length; i += 10000) {
    const batch = urls.slice(i, i + 10000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: batch }),
    });
    // 200 = accepted, 202 = accepted (key check pending). Anything else is a problem.
    console.log(`IndexNow: ${res.status} ${res.statusText} for ${batch.length} URL(s)`);
    if (res.status !== 200 && res.status !== 202) {
      console.error(await res.text());
      process.exit(1);
    }
  }
}

main().catch((e) => {
  console.error("IndexNow failed:", e.message);
  process.exit(1);
});
