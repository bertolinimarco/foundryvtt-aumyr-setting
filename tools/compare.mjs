/**
 * Compare the v1 compendium (src/legacy/aumyr-world) with the generated lore pack.
 * Every v1 journal entry should exist as a page with the same id (map notes point to it)
 * and roughly the same text.
 *
 *   npm run compare [-- --lang it]
 */
import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import YAML from "yaml";
import { LEGACY_DIR, OUT_JSON, ROOT, packName } from "./build/config.mjs";

const { values: args } = parseArgs({ options: { lang: { type: "string", default: "it" }, verbose: { type: "boolean" } } });

const readDir = async dir => Promise.all((await fs.readdir(dir)).filter(f => f.endsWith(".json"))
  .map(async f => JSON.parse(await fs.readFile(path.join(dir, f), "utf8"))));

const words = html => (html ?? "").replace(/<[^>]+>/g, " ").replace(/@UUID\[[^\]]+\]\{([^}]*)\}/g, "$1")
  .replace(/&[a-z]+;/g, " ").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

function similarity(a, b) {
  const count = list => list.reduce((m, w) => m.set(w, (m.get(w) ?? 0) + 1), new Map());
  const A = count(a), B = count(b);
  let common = 0;
  for ( const [w, n] of A ) common += Math.min(n, B.get(w) ?? 0);
  return common / Math.max(a.length, b.length, 1);
}

const legacy = (await readDir(path.join(LEGACY_DIR, "aumyr-world"))).filter(d => d._key.startsWith("!journal!"));
const generated = (await readDir(path.join(OUT_JSON, packName("lore", args.lang)))).filter(d => d._key.startsWith("!journal!"));
const pages = new Map();
for ( const e of generated ) for ( const p of e.pages ) pages.set(p._id, { entry: e, page: p });
const entries = new Map(generated.map(e => [e._id, e]));

const noteTargets = new Set();
for ( const s of await readDir(path.join(LEGACY_DIR, "aumyr-maps")) ) for ( const n of s.notes ?? [] ) noteTargets.add(n.entryId);

const redirects = YAML.parse(await fs.readFile(path.join(ROOT, "content/legacy.yml"), "utf8")).redirects ?? {};
const rows = [];
const missing = [];
for ( const old of legacy ) {
  const oldWords = words(old.pages.map(p => p.text?.content).join(" "));
  const hit = pages.get(old._id);
  const asEntry = entries.get(old._id);
  if ( !hit && !asEntry ) {
    if ( !redirects[old.name] ) missing.push(old);
    continue;
  }
  const newHtml = hit ? hit.page.text.content : asEntry.pages[0].text.content;
  const where = hit ? `${hit.entry.name} › ${hit.page.name}` : `${asEntry.name} (entry)`;
  rows.push({ name: old.name, where, sim: similarity(oldWords, words(newHtml)), oldLen: oldWords.length, newLen: words(newHtml).length });
}

const used = new Set(legacy.map(d => d._id));
const added = [...pages.values()].filter(({ page }) => !used.has(page._id));

rows.sort((a, b) => a.sim - b.sim);
const low = rows.filter(r => r.sim < 0.9);
console.log(`v1 entries: ${legacy.length} | matched: ${rows.length} | redirected: ${Object.keys(redirects).length} | missing: ${missing.length} | new pages: ${added.length}`);
console.log(`text similarity ≥ 90%: ${rows.length - low.length}/${rows.length}`);
if ( low.length ) {
  console.log("\nLower similarity (v1 words → generated words):");
  for ( const r of (args.verbose ? low : low.slice(0, 25)) ) console.log(`  ${(r.sim * 100).toFixed(0).padStart(3)}%  ${r.name} → ${r.where}  (${r.oldLen} → ${r.newLen})`);
}
if ( missing.length ) {
  console.log("\nv1 entries with no generated counterpart:");
  for ( const m of missing ) console.log(`  ${m.name}${noteTargets.has(m._id) ? "  ⚠ map note points here" : ""}`);
}
if ( added.length ) {
  console.log("\nNew pages (not in v1):");
  console.log(`  ${added.map(({ entry, page }) => `${entry.name} › ${page.name}`).join("\n  ")}`);
}
