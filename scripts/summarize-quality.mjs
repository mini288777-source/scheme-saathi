import fs from "node:fs";
import path from "node:path";

const dir = "D:/oaw/scheme-saathi/docs/quality";
const files = process.argv.slice(2);
for (const f of files) {
  const full = path.join(dir, f);
  if (!fs.existsSync(full)) {
    console.log("MISSING:", f);
    continue;
  }
  const j = JSON.parse(fs.readFileSync(full, "utf8"));
  if (j.categories) {
    const cats = Object.fromEntries(
      Object.entries(j.categories).map(([k, v]) => [k, Math.round((v.score ?? 0) * 100)])
    );
    const fails = Object.values(j.audits)
      .filter(
        (a) =>
          a.score !== null &&
          a.score < 1 &&
          a.scoreDisplayMode !== "manual" &&
          a.scoreDisplayMode !== "informative" &&
          a.scoreDisplayMode !== "notApplicable"
      )
      .map((a) => `${a.id}(${a.score}): ${a.title}`);
    console.log(`=== ${f} === ${JSON.stringify(cats)}`);
    for (const x of fails) console.log(`  - ${x}`);
  } else if (Array.isArray(j) && j[0]?.violations) {
    const v = j[0].violations;
    console.log(`=== ${f} === violations=${v.length}`);
    for (const item of v) {
      console.log(`  - [${item.impact}] ${item.id}: ${item.help} (${item.nodes.length} node(s))`);
    }
  }
}
