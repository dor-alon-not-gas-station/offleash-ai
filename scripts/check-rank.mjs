// Checks whether tryoffleash.app is on Google's first page (US, desktop) for the
// terms in src/content/search-terms.json. Each term uses one SerpApi search.
// Usage: SERPAPI_KEY=... node scripts/check-rank.mjs [--issue]
//   --issue  save the result in a GitHub issue, and comment on it when the site
//            enters or leaves the first page
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"

const DOMAIN = "tryoffleash.app"
const ISSUE_TITLE = "Google first page tracker"

const targets = JSON.parse(
  readFileSync(new URL("../src/content/search-terms.json", import.meta.url), "utf8")
)
const key = process.env.SERPAPI_KEY
if (!key) throw new Error("SERPAPI_KEY is not set")

/** Our best result on the first page, or null if we aren't on it. */
async function findRank(term) {
  const params = new URLSearchParams({
    engine: "google",
    q: term,
    location: "United States",
    gl: "us",
    hl: "en",
    api_key: key,
  })
  const response = await fetch(`https://serpapi.com/search.json?${params}`)
  const data = await response.json()
  if (!response.ok || data.search_metadata?.status !== "Success")
    throw new Error(`"${term}": ${data.error ?? `HTTP ${response.status}`}`)

  const ours = (data.organic_results ?? []).find(({ link }) => {
    const { hostname } = new URL(link)
    return hostname === DOMAIN || hostname.endsWith(`.${DOMAIN}`)
  })
  return ours ? { position: ours.position, link: ours.link } : null
}

const gh = (args, input) => execFileSync("gh", args, { input, encoding: "utf8" })

function saveToIssue(ranks) {
  const issues = JSON.parse(
    gh(["issue", "list", "--state", "all", "--limit", "1000", "--json", "number,title,body"])
  )
  const issue = issues.find(({ title }) => title === ISSUE_TITLE)
  const saved = issue?.body.match(/<!-- ranks:(.*) -->/)?.[1]
  const previous = saved ? JSON.parse(saved) : {}

  const rows = Object.entries(ranks).map(
    ([term, rank]) =>
      `| ${term} | ${rank ? `Yes, [#${rank.position}](${rank.link})` : "No"} |`
  )
  const body = `Is ${DOMAIN} on Google's first page? US results on desktop, without ads.

| Search | First page |
| --- | --- |
${rows.join("\n")}

Last checked: ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC

You get a comment here when a search enters or leaves the first page.

<!-- ranks:${JSON.stringify(ranks)} -->
`
  if (!issue) {
    const owner = process.env.GITHUB_REPOSITORY_OWNER
    gh(
      ["issue", "create", "--title", ISSUE_TITLE, "--body-file", "-", ...(owner ? ["--assignee", owner] : [])],
      body
    )
    return
  }

  const changes = Object.entries(ranks)
    .filter(([term, rank]) => Boolean(rank) !== Boolean(previous[term]))
    .map(([term, rank]) =>
      rank
        ? `**"${term}" is on Google's first page**, at #${rank.position}: ${rank.link}`
        : `"${term}" is no longer on Google's first page.`
    )
  // Comment first: if it fails, the next run sees the same change and retries.
  if (changes.length)
    gh(["issue", "comment", String(issue.number), "--body-file", "-"], changes.join("\n\n"))
  gh(["issue", "edit", String(issue.number), "--body-file", "-"], body)
}

const ranks = {}
for (const term of targets.flatMap(({ terms }) => terms)) {
  ranks[term] = await findRank(term)
  const rank = ranks[term]
  console.log(`${term}: ${rank ? `#${rank.position} ${rank.link}` : "not on the first page"}`)
}
if (process.argv.includes("--issue")) saveToIssue(ranks)
