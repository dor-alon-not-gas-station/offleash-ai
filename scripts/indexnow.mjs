// Tells Bing and other IndexNow search engines (not Google) about every page in
// the live sitemap. Run it after a release is deployed.
// Usage: npm run indexnow
const SITE = "https://www.tryoffleash.app"
// Not a secret: IndexNow checks that public/<key>.txt is on the site.
const key = "1f05ecb6e6f7104a5d8a42c945fbcc88"

const read = async (url) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`)
  return (await response.text()).trim()
}

if ((await read(`${SITE}/${key}.txt`)) !== key)
  throw new Error("The key file on the site doesn't match")

const sitemap = await read(`${SITE}/sitemap.xml`)
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url)
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key, urlList }),
})
if (!response.ok)
  throw new Error(`IndexNow: HTTP ${response.status} ${await response.text()}`)
console.log(`Submitted ${urlList.length} URLs`)
