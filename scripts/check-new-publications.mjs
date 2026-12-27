// Finds works on OpenAlex linked to the PI's ORCID that are not yet in assets/data.js,
// and opens a GitHub issue for review. This script never edits the website.
import fs from "node:fs";
import vm from "node:vm";

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync("assets/data.js", "utf8"), sandbox);
const D = sandbox.window.SPHERE_DATA;
if (!D.orcid) throw new Error("No orcid value found in assets/data.js");

const norm = s => (s || "").replace(/<[^>]+>/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const cleanDoi = s => (s || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "");
const titles = new Set(D.publications.map(p => norm(p.title)));
const journalTitles = new Set(D.publications.filter(p => p.type === "journal").map(p => norm(p.title)));
const dois = new Set(D.publications.map(p => cleanDoi(p.doi)).filter(Boolean));

async function getJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`${new URL(url).hostname} returned status ${res.status}`);
  return res.json();
}

const params = new URLSearchParams({ filter: `author.orcid:${D.orcid}`, "per-page": "100", sort: "publication_date:desc" });
if (process.env.OPENALEX_API_KEY) params.set("api_key", process.env.OPENALEX_API_KEY);
const { results } = await getJson(`https://api.openalex.org/works?${params}`);
if (!Array.isArray(results)) throw new Error("OpenAlex sent an unexpected reply");

// A published article is compared with journal entries only, so it is still reported when the
// site lists the same title as a submitted manuscript, preprint, talk or poster.
const isArticle = w => ["article", "review"].includes(w.type);
const listed = w => (isArticle(w) ? journalTitles : titles).has(norm(w.title)) || dois.has(cleanDoi(w.doi));

// Conference abstracts are skipped: talks and posters are added by hand
let found = results.filter(w => w.title && w.type !== "conference-abstract" && !listed(w));

// Skip anything already reported in an earlier issue, open or closed
const repo = process.env.GITHUB_REPOSITORY, token = process.env.GITHUB_TOKEN;
const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" };
if (repo && token) {
  const issues = await getJson(`https://api.github.com/repos/${repo}/issues?state=all&per_page=100`, { headers });
  const reported = issues.filter(i => i.user?.login === "github-actions[bot]").map(i => i.body || "").join("\n");
  const seen = new Set(reported.match(/openalex\.org\/W\d+/g) || []);
  found = found.filter(w => !seen.has(w.id.replace("https://", "")));
}
if (!found.length) {
  console.log(`Checked ${results.length} records. Nothing new.`);
  process.exit(0);
}

// "Felix Abayomi Ogunmokun" -> "Ogunmokun, F.A."
function shortName(name) {
  const parts = name.trim().split(/\s+/);
  const last = parts.pop();
  const initials = parts.map(x => x.split("-").map(y => y[0].toUpperCase() + ".").join("-")).join("");
  return initials ? `${last}, ${initials}` : last;
}
function authorList(w) {
  const a = (w.authorships || []).map(x => shortName(x.author.display_name));
  return a.length > 1 ? `${a.slice(0, -1).join(", ")}, & ${a.at(-1)}` : a.join("");
}
function venue(w) {
  const b = w.biblio || {};
  const pages = b.first_page ? (b.last_page && b.last_page !== b.first_page ? `${b.first_page}–${b.last_page}` : b.first_page) : "";
  const vol = b.volume ? b.volume + (b.issue ? `(${b.issue})` : "") : "";
  return [w.primary_location?.source?.display_name || "CHECK JOURNAL NAME", vol, pages].filter(Boolean).join(", ");
}
const plain = s => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const q = s => JSON.stringify(plain(s));
const line = w => `{ type: "journal", year: ${Number(w.publication_year)}, title: ${q(w.title)}, authors: ${q(authorList(w))}, venue: ${q(venue(w))}, doi: ${q(cleanDoi(w.doi))} },`;

const articles = found.filter(isArticle), others = found.filter(w => !isArticle(w));
let body = "Found on OpenAlex under your ORCID and not yet on the website. **Nothing has been changed on the site.**\n";
if (articles.length) {
  body += "\n## Journal articles\nCheck each entry, especially author initials, volume and pages. To add it, paste the line into `assets/data.js` just below `publications: [`. If the paper is already there as `type: \"submitted\"`, replace that line instead.\n";
  for (const w of articles) body += `\n${w.doi || ""} (record: ${w.id})\n\n\`\`\`js\n${line(w)}\n\`\`\`\n`;
}
if (others.length) {
  body += "\n## Other records (for information)\n";
  for (const w of others) body += `- ${plain(w.title)} (${w.type}, ${w.publication_year}) ${w.doi || ""} (record: ${w.id})\n`;
}
body += "\nClose this issue when done. Records listed here will not be reported again.\n";

if (repo && token) {
  const issue = await getJson(`https://api.github.com/repos/${repo}/issues`, {
    method: "POST", headers, body: JSON.stringify({ title: `Publications to review: ${found.length} new`, body })
  });
  console.log(`Opened ${issue.html_url}`);
} else {
  console.log(body);
}
