/**
 * Build the Aumyr compendiums from the website Markdown.
 *
 *   npm run build                 all languages
 *   npm run build -- --lang it    only one language
 *   npm run build -- --no-pack    write JSON only (build/json), skip LevelDB
 *   npm run check                 no LevelDB, list untranslated pages, exit 1 on warnings
 */
import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import YAML from "yaml";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import * as C from "./config.mjs";
import { parseMarkdown, resolveOptions, planPages, alignPages, pageMarkdown, nodeAt } from "./parse.mjs";
import { createRenderer, headingSlug, slugify } from "./render.mjs";
import { createIdRegistry } from "./ids.mjs";
import { convertImages } from "./assets.mjs";
import { loadSceneSources, buildScenes } from "./scenes.mjs";
import { writeDist } from "./dist.mjs";
import { loadSystemSources, buildSystemPacks } from "./system.mjs";
import { buildDecks } from "./cards.mjs";

const { values: args } = parseArgs({ options: { lang: { type: "string" }, "no-pack": { type: "boolean" }, check: { type: "boolean" } } });
const languages = C.LANGUAGES.filter(l => !args.lang || l.lang === args.lang);
const structure = YAML.parse(await fs.readFile(C.STRUCTURE_FILE, "utf8"));
const ids = await createIdRegistry();
const warnings = [];
const warn = (lang, msg) => warnings.push(`[${lang}] ${msg}`);
const stats = { _stats: { coreVersion: "14.371", systemId: null, systemVersion: null } };

const readSource = async (lang, source) => {
  try { return await fs.readFile(path.join(C.SITE_DIR, lang.dir, source), "utf8"); }
  catch { return null; }
};
const keyOf = source => source.replace(/\.md$/i, "");

// 1. Reference language: parse, plan pages, assign ids ---------------------------------------
const plans = [];
for ( const [index, cfg] of structure.entries.entries() ) {
  const text = await readSource(C.REFERENCE, cfg.source);
  if ( text === null ) throw new Error(`Missing reference source ${cfg.source} in ${C.SITE_DIR}`);
  const tree = parseMarkdown(text);
  const options = resolveOptions(tree, cfg);
  const { pages, categories } = planPages(tree, options);
  const key = keyOf(cfg.source);
  const entryId = ids.entry(key, tree.text);
  const pageIds = pages.map(p => {
    const node = nodeAt(tree, p.main);
    return p.main.length === 0
      ? ids.page(`${key}#`, node.text, tree.text, { intro: true })
      : ids.page(`${key}#${slugify(node.text)}`, node.text, tree.text);
  });
  const categoryIds = Object.fromEntries(categories.map(i => [i, ids.other(`${key}@${slugify(tree.children[i].text)}`)]));
  plans.push({ cfg, key, tree, options, pages, categories, entryId, pageIds, categoryIds, sort: (index + 1) * 1000 });
}
const folderIds = Object.fromEntries(Object.keys(structure.folders).map(k => [k, ids.other(`folder:${k}`)]));

// v1 journal entry id → where that place lives now (same in every language)
const targets = new Map();
for ( const plan of plans ) {
  targets.set(plan.entryId, { entryId: plan.entryId, pageId: null });
  plan.pageIds.forEach(pageId => targets.set(pageId, { entryId: plan.entryId, pageId }));
}
const pageTargets = new Map([...targets.values()].filter(t => t.pageId).map(t => [t.pageId, t]));
for ( const [name, key] of Object.entries(ids.bridge.redirects ?? {}) ) {
  const target = pageTargets.get(ids.get(key));
  if ( !target ) { warn("all", `content/legacy.yml: redirect target "${key}" not found`); continue; }
  for ( const e of ids.legacy.entries.filter(e => e.name === ids.norm(name)) ) targets.set(e.id, target);
}
const sceneConfig = YAML.parse(await fs.readFile(path.join(C.ROOT, "content/scenes.yml"), "utf8"));
const sceneSources = await loadSceneSources();
const systemConfig = YAML.parse(await fs.readFile(path.join(C.ROOT, "content/system.yml"), "utf8"));
const systemSources = await loadSystemSources(systemConfig);
const cardsConfig = YAML.parse(await fs.readFile(path.join(C.ROOT, "content/cards.yml"), "utf8"));

/** Write a pack as JSON (build/json) and LevelDB (packs/) */
async function writePack(pack, docs) {
  const jsonDir = path.join(C.OUT_JSON, pack);
  await fs.rm(jsonDir, { recursive: true, force: true });
  await fs.mkdir(jsonDir, { recursive: true });
  for ( const d of docs ) {
    const prefix = d._key.startsWith("!folders!") ? "_folder_" : "";
    await fs.writeFile(path.join(jsonDir, `${prefix}${slugify(d.name) || "doc"}_${d._id}.json`), `${JSON.stringify(d, null, 2)}\n`);
  }
  if ( args["no-pack"] ) return;
  const packDir = path.join(C.OUT_PACKS, pack);
  await fs.rm(packDir, { recursive: true, force: true });
  await compilePack(jsonDir, packDir, { log: false });
}

// 2. Every language --------------------------------------------------------------------------
const images = []; // ImageJob list

/** Website image ("/images/figures/01.png") → webp in the module ("assets/site/figures/01.webp") */
function siteAsset(src) {
  const file = src.replace(/^\/images\//, "").replace(/\.[a-z0-9]+$/i, ".webp");
  images.push({ input: path.join(C.SITE_DIR, ".vuepress/public", src), output: path.join(C.OUT_ASSETS, file), width: 2000 });
  return C.assetPath(file);
}
const report = {}; // translation coverage per language → build/report.json
for ( const lang of languages ) {
  const pack = C.packName(structure.pack, lang.lang);
  const uuid = (entryId, pageId) => `Compendium.${C.MODULE_ID}.${pack}.JournalEntry.${entryId}`
    + (pageId ? `.JournalEntryPage.${pageId}` : "");
  const i18n = JSON.parse(await fs.readFile(path.join(C.ROOT, "lang", `${lang.lang}.json`), "utf8"));

  // Pages of this language, aligned with the reference; misaligned or missing → reference text
  const coverage = { pages: 0, fallback: [] };
  for ( const plan of plans ) {
    const ref = plan.pages.map(page => ({ tree: plan.tree, page, fallback: lang !== C.REFERENCE }));
    let tree = plan.tree;
    let sources = ref;
    if ( lang !== C.REFERENCE ) {
      const text = await readSource(lang, plan.cfg.source);
      if ( text === null ) warn(lang.lang, `${plan.cfg.source}: missing, using ${C.REFERENCE.lang}`);
      else {
        const local = parseMarkdown(text);
        const localPlan = planPages(local, plan.options);
        const { map, groups } = alignPages(plan.tree, plan, local, localPlan);
        for ( const g of groups ) warn(lang.lang, `${plan.cfg.source}: "${g}" not aligned with ${C.REFERENCE.lang}, using ${C.REFERENCE.lang} for its pages`);
        if ( local.children.length === plan.tree.children.length ) tree = local;
        sources = ref.map((r, i) => map[i] < 0 ? r : { tree: local, page: localPlan.pages[map[i]], fallback: false });
      }
    }
    coverage.pages += sources.length;
    sources.forEach((src, i) => { if ( src.fallback ) coverage.fallback.push(`${plan.cfg.source} › ${nodeAt(plan.tree, plan.pages[i].main).text}`); });
    plan.local = { tree, sources };
  }

  // Link index: "<source>" and "<source>#<anchor>" → document
  const linkIndex = new Map();
  for ( const plan of plans ) {
    linkIndex.set(plan.cfg.source.toLowerCase(), { uuid: uuid(plan.entryId) });
    plan.local.sources.forEach(({ tree, page }, p) => {
      const pageUuid = uuid(plan.entryId, plan.pageIds[p]);
      const add = (slug, anchor) => {
        const k = `${plan.cfg.source.toLowerCase()}#${slug}`;
        if ( !linkIndex.has(k) ) linkIndex.set(k, { uuid: pageUuid, anchor });
      };
      const visit = (node, isMain, deep) => {
        if ( node.level ) {
          const slug = node.anchor ?? slugify(node.text);
          add(slug, isMain ? undefined : slug);
        }
        for ( const line of node.body ) {
          const m = line.match(/^#{4,6}[ \t]+(.*?)\s*$/);
          if ( m ) add(headingSlug(m[1]), headingSlug(m[1]));
        }
        if ( deep ) node.children.forEach(c => visit(c, false, true));
      };
      for ( const part of page.parts ) {
        const node = nodeAt(tree, part.path);
        visit(node, part.path.join() === page.main.join(), part.deep);
      }
    });
  }

  const resolveLink = source => href => {
    if ( !href || /^(https?:|mailto:)/i.test(href) ) return null;
    const route = `/${lang.dir ? `${lang.dir}/` : ""}${source.replace(/(^|\/)README\.md$/i, "$1").replace(/\.md$/i, ".html")}`;
    const url = new URL(href, `https://site${route}`);
    let p = decodeURIComponent(url.pathname);
    if ( lang.dir && p.startsWith(`/${lang.dir}/`) ) p = p.slice(lang.dir.length + 1);
    p = p.replace(/^\//, "").replace(/\.(html|md)$/i, "").replace(/\/$/, "");
    const anchor = decodeURIComponent(url.hash.slice(1));
    for ( const candidate of [`${p}.md`, `${p}/README.md`, `${p}/readme.md`, p ? null : "README.md"].filter(Boolean) ) {
      const base = candidate.toLowerCase();
      if ( !linkIndex.has(base) ) continue;
      if ( !anchor ) return linkIndex.get(base);
      const hit = linkIndex.get(`${base}#${anchor}`);
      if ( hit ) return hit;
      warn(lang.lang, `${source}: anchor "${href}" not found, linking the entry`);
      return linkIndex.get(base);
    }
    return { url: `${C.SITE_URL}${url.pathname}${url.hash}` };
  };

  // Names linked automatically wherever they are mentioned: pages of the files in structure.autolink
  const mentions = [];
  for ( const plan of plans.filter(p => (structure.autolink ?? []).includes(p.cfg.source)) ) {
    plan.local.sources.forEach(({ tree, page }, p) => {
      if ( !page.main.length ) return;   // not the overview page
      mentions.push({ name: nodeAt(tree, page.main).text, uuid: uuid(plan.entryId, plan.pageIds[p]) });
    });
  }

  /** Markdown renderer for a website file: links resolved from that file, images copied into the module */
  const rendererFor = source => createRenderer({
    link: resolveLink(source),
    image: src => src?.startsWith("/images/") ? siteAsset(src) : src,
    mentions
  });

  // Documents
  const docs = [];
  for ( const [k, f] of Object.entries(structure.folders) ) {
    const id = folderIds[k];
    docs.push({ _id: id, name: i18n[f.key] ?? f.key, type: "JournalEntry", folder: null, sorting: "m",
      sort: f.sort, color: null, description: "", flags: {}, ...stats, _key: `!folders!${id}` });
  }
  for ( const plan of plans ) {
    const { tree, sources } = plan.local;
    const renderer = rendererFor(plan.cfg.source);
    const e = plan.entryId;
    const categories = plan.categories.map((i, n) => ({
      _id: plan.categoryIds[i], name: nodeAt(tree, [i]).text, sort: (n + 1) * 1000, flags: {},
      _key: `!journal.categories!${e}.${plan.categoryIds[i]}`
    }));
    // Foundry lists uncategorized pages last: when a journal has categories, the overview page and
    // the other pages without a category go into a first "Overview" category
    const overviewId = categories.length ? ids.other(`${plan.key}@_overview`) : null;
    if ( overviewId ) categories.unshift({ _id: overviewId, name: i18n["AUMYR.Category.Overview"] ?? "Overview",
      sort: 0, flags: {}, _key: `!journal.categories!${e}.${overviewId}` });
    const pages = plan.pages.map((refPage, p) => ({
      _id: plan.pageIds[p],
      name: nodeAt(sources[p].tree, sources[p].page.main).text,
      type: "text",
      title: { show: true, level: 1 },
      text: { content: renderer.render(pageMarkdown(sources[p].tree, sources[p].page), { self: uuid(e, plan.pageIds[p]) }), format: 1 },
      category: refPage.category === null ? overviewId : plan.categoryIds[refPage.category],
      sort: (p + 1) * 1000,
      ownership: { default: -1 },
      flags: sources[p].fallback ? { [C.MODULE_ID]: { fallback: C.REFERENCE.lang } } : {},
      ...stats,
      _key: `!journal.pages!${e}.${plan.pageIds[p]}`
    }));
    docs.push({
      _id: e, name: tree.text, folder: folderIds[plan.cfg.folder] ?? null, sort: plan.sort,
      categories, pages, ownership: { default: 0 },
      flags: { core: { sheetClass: `${C.MODULE_ID}.AumyrJournalSheet` }, [C.MODULE_ID]: { source: plan.cfg.source, lang: lang.lang } },
      ...stats, _key: `!journal!${e}`
    });
  }

  await writePack(pack, docs);
  const pageCount = docs.reduce((n, d) => n + (d.pages?.length ?? 0), 0);
  const translated = coverage.pages - coverage.fallback.length;
  console.log(`${pack}: ${plans.length} journals, ${pageCount} pages`
    + (lang === C.REFERENCE ? "" : `, ${translated}/${coverage.pages} translated (${Math.round(translated / coverage.pages * 100)}%)`));
  report[lang.lang] = { pages: coverage.pages, translated, fallback: coverage.fallback };

  // Game-system compendiums of this language
  const rulesFile = path.join(C.ROOT, "content/rules", `${lang.lang}.yml`);
  const rules = YAML.parse(await fs.readFile(rulesFile, "utf8").catch(() => "")) ?? {};
  const systems = await buildSystemPacks({
    rules: rules.documents ?? {}, i18n,
    config: systemConfig, sources: systemSources, lang, read: readSource, renderer: rendererFor,
    lookup: (file, heading) => linkIndex.get(`${file.toLowerCase()}#${slugify(heading)}`) ?? null,
    stubId: key => ids.other(key),
    asset: siteAsset,
    warn: msg => warn(lang.lang, msg)
  });
  for ( const [kind, r] of Object.entries(systems) ) {
    const name = C.packName(kind, lang.lang);
    await writePack(name, r.docs);
    console.log(`${name}: ${r.total} documents (${r.stubs} descriptive)` + (lang === C.REFERENCE ? "" : `, ${r.translated}/${r.total} translated`));
    report[lang.lang][kind] = { total: r.total, translated: r.translated, fallback: r.fallback };
  }

  // Card decks of this language
  const decks = await buildDecks({ config: cardsConfig, lang, read: readSource, renderer: rendererFor,
    id: key => ids.other(key), asset: siteAsset, warn: msg => warn(lang.lang, msg) });
  const deckPack = C.packName(cardsConfig.pack, lang.lang);
  await writePack(deckPack, decks.docs);
  console.log(`${deckPack}: ${decks.docs.length} decks, ${decks.cards} cards` + (lang === C.REFERENCE ? "" : `, ${decks.translated}/${decks.cards} translated`));
  report[lang.lang].cards = { total: decks.cards, translated: decks.translated, fallback: decks.fallback };

  // Scenes of this language
  const scenePack = C.packName(sceneConfig.pack, lang.lang);
  const scenes = buildScenes({ sources: sceneSources, config: sceneConfig, lang: lang.lang,
    // Notes already pointing to a current page (scenes pulled from Foundry) are kept, v1 notes are redirected
    target: note => (note.pageId && pageTargets.get(note.pageId)) || targets.get(note.entryId) || null,
    images, warn: msg => warn(lang.lang, msg) });
  await writePack(scenePack, scenes);
  const notes = scenes.reduce((n, d) => n + (d.notes?.length ?? 0), 0);
  console.log(`${scenePack}: ${scenes.filter(d => d._key.startsWith("!scenes!")).length} scenes, ${notes} notes`);
}

// 4. Images, ids, report ---------------------------------------------------------------------
const converted = await convertImages(images, warnings);
console.log(`assets: ${new Set(images.map(i => i.output)).size} images (${converted} converted)`);
await writeDist();
console.log(`dist: module.json v${C.PACKAGE.version}`);
// In check mode ids are not written: new ones mean content/ids.json must be updated and committed
if ( args.check ) {
  if ( ids.added.length ) warnings.push(`[ids] ${ids.added.length} new ids (${ids.added.slice(0, 5).join(", ")}${ids.added.length > 5 ? ", …" : ""}): run "npm run build" and commit content/ids.json`);
}
else await ids.save();
await fs.writeFile(path.join(C.ROOT, "build/report.json"), `${JSON.stringify({ report, warnings }, null, 2)}\n`);
if ( args.check ) {
  for ( const [lang, r] of Object.entries(report) ) {
    if ( !r.fallback.length ) continue;
    console.log(`\n[${lang}] ${r.fallback.length} pages use the ${C.REFERENCE.lang} text:`);
    for ( const f of r.fallback ) console.log(`  ${f}`);
  }
}
if ( warnings.length ) {
  console.log(`\n${warnings.length} warnings:`);
  for ( const w of warnings ) console.log(`  ${w}`);
  if ( args.check ) process.exitCode = 1;
}
