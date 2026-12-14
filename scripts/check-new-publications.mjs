import fs from "node:fs";
import vm from "node:vm";

const dataPath = "assets/data.js";
const raw = fs.readFileSync(dataPath, "utf8");

// Extract SPHERE_DATA safely
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(raw, sandbox);
const D = sandbox.window.SPHERE_DATA;

const existingTitles = new Set(
  (D.publications || []).map(p => (p.title || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())
);

// Query OpenAlex API for recent works by Felix Ogunmokun (reliable automated scholarly endpoint)
const queryUrl = "https://api.openalex.org/works?search=Felix+Ogunmokun&sort=publication_date:desc&per-page=15";
const res = await fetch(queryUrl, { headers: { "User-Agent": "SPHERE-Lab-Site (fogunmok@tnstate.edu)" } });
if (!res.ok) {
  console.log("Scholarly API check returned status", res.status, "- skipping without changes.");
  process.exit(0);
}

const payload = await res.json();
const works = Array.isArray(payload.results) ? payload.results : [];

const newlyFound = [];
for (const w of works) {
  const title = (w.title || "").trim();
  if (!title) continue;
  const norm = title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (!existingTitles.has(norm)) {
    const authors = (w.authorships || []).map(a => a.author?.display_name).filter(Boolean).join(", ");
    const venue = w.primary_location?.source?.display_name || "Journal Article";
    const year = w.publication_year || new Date().getFullYear();
    newlyFound.push({
      type: "journal",
      year,
      title,
      authors,
      venue,
      newAlert: true,
      discoveredAt: new Date().toISOString().slice(0, 10)
    });
    existingTitles.add(norm);
  }
}

if (newlyFound.length === 0) {
  console.log("No new publications detected.");
  process.exit(0);
}

// Insert new publications at the top of D.publications and tag newAlert: true
const marker = "  publications: [";
const idx = raw.indexOf(marker);
if (idx === -1) {
  console.error("Could not find publications array in assets/data.js");
  process.exit(1);
}

const serializedNew = newlyFound
  .map(item => `    ${JSON.stringify(item)},`)
  .join("\n");

const updatedFile =
  raw.slice(0, idx + marker.length) +
  "\n" +
  serializedNew +
  raw.slice(idx + marker.length);

fs.writeFileSync(dataPath, updatedFile, "utf8");
console.log(`Added ${newlyFound.length} new publication(s) tagged with newAlert: true.`);
