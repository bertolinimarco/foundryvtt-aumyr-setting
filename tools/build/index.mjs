/**
 * Build the Aumyr compendiums from the website Markdown.
 *
 *   npm run build                 all languages
 *   npm run build -- --lang it    only one language
 *   npm run build -- --no-pack    write JSON only (build/json), skip LevelDB
 */
import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import YAML from "yaml";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import * as C from "./config.mjs";
import { parseMarkdown, planPages, pageMarkdown, nodeAt, sameShape } from "./parse.mjs";
import { createRenderer, headingSlug, slugify } from "./render.mjs";
import { createIdRegistry } from "./ids.mjs";
import { convertImages } from "./assets.mjs";
import { loadSceneSources, buildScenes } from "./scenes.mjs";

const { values: args } = parseArgs({ options: { lang: { type: "string" }, "no-pack": { type: "boolean" } } });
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
  const { pages, categories } = planPages(tree, cfg);
  const key = keyOf(cfg.source);
  const entryId = ids.entry(key, tree.text);
  const pageIds = pages.map(p => {
    const node = nodeAt(tree, p.main);
    return p.main.length === 0
      ? ids.page(`${key}#`, node.text, tree.text, { intro: true })
      : ids.page(`${key}#${slugify(node.text)}`, node.text, tree.text);
  });
  const categoryIds = Object.fromEntries(categories.map(i => [i, ids.other(`${key}@${slugify(tree.children[i].text)}`)]));
  plans.push({ cfg, key, tree, pages, categories, entryId, pageIds, categoryIds, sort: (index + 1) * 1000 });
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
for ( const lang of languages ) {
  const pack = C.packName(structure.pack, lang.lang);
  const uuid = (entryId, pageId) => `Compendium.${C.MODULE_ID}.${pack}.JournalEntry.${entryId}`
    + (pageId ? `.JournalEntryPage.${pageId}` : "");
  const i18n = JSON.parse(await fs.readFile(path.join(C.ROOT, "lang", `${lang.lang}.json`), "utf8"));

  // Trees for this language (fallback to the reference one when missing or misaligned)
  for ( const plan of plans ) {
    const text = lang === C.REFERENCE ? null : await readSource(lang, plan.cfg.source);
    let tree = plan.tree;
    if ( lang !== C.REFERENCE ) {
      const candidate = text === null ? null : parseMarkdown(text);
      if ( !candidate ) warn(lang.lang, `${plan.cfg.source}: missing, using ${C.REFERENCE.lang}`);
      else if ( !sameShape(candidate, plan.tree) ) warn(lang.lang, `${plan.cfg.source}: headings not aligned with ${C.REFERENCE.lang}, using ${C.REFERENCE.lang} (add {#anchors} or fix headings)`);
      else tree = candidate;
    }
    plan.local = { tree, fallback: tree === plan.tree && lang !== C.REFERENCE };
  }

  // Link index: "<source>" and "<source>#<anchor>" → document
  const linkIndex = new Map();
  for ( const plan of plans ) {
    const { tree } = plan.local;
    linkIndex.set(plan.cfg.source.toLowerCase(), { uuid: uuid(plan.entryId) });
    plan.pages.forEach((page, p) => {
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

  // Documents
  const docs = [];
  for ( const [k, f] of Object.entries(structure.folders) ) {
    const id = folderIds[k];
    docs.push({ _id: id, name: i18n[f.key] ?? f.key, type: "JournalEntry", folder: null, sorting: "m",
      sort: f.sort, color: null, description: "", flags: {}, ...stats, _key: `!folders!${id}` });
  }
  for ( const plan of plans ) {
    const { tree, fallback } = plan.local;
    const renderer = createRenderer({
      link: resolveLink(plan.cfg.source),
      image: src => {
        if ( !src?.startsWith("/images/") ) return src;
        const file = `${path.basename(src, path.extname(src))}.webp`;
        images.push({ input: path.join(C.SITE_DIR, ".vuepress/public", src), output: path.join(C.OUT_ASSETS, file), width: 2000 });
        return C.assetPath(file);
      }
    });
    const e = plan.entryId;
    const categories = plan.categories.map((i, n) => ({
      _id: plan.categoryIds[i], name: nodeAt(tree, [i]).text, sort: (n + 1) * 1000, flags: {},
      _key: `!journal.categories!${e}.${plan.categoryIds[i]}`
    }));
    const pages = plan.pages.map((page, p) => ({
      _id: plan.pageIds[p],
      name: nodeAt(tree, page.main).text,
      type: "text",
      title: { show: true, level: 1 },
      text: { content: renderer.render(pageMarkdown(tree, page)), format: 1 },
      category: page.category === null ? null : plan.categoryIds[page.category],
      sort: (p + 1) * 1000,
      ownership: { default: -1 },
      flags: {},
      ...stats,
      _key: `!journal.pages!${e}.${plan.pageIds[p]}`
    }));
    docs.push({
      _id: e, name: tree.text, folder: folderIds[plan.cfg.folder] ?? null, sort: plan.sort,
      categories, pages, ownership: { default: 0 },
      flags: { [C.MODULE_ID]: { source: plan.cfg.source, lang: lang.lang, fallback } },
      ...stats, _key: `!journal!${e}`
    });
  }

  await writePack(pack, docs);
  const pageCount = docs.reduce((n, d) => n + (d.pages?.length ?? 0), 0);
  console.log(`${pack}: ${plans.length} journals, ${pageCount} pages`);

  // Scenes of this language
  const scenePack = C.packName(sceneConfig.pack, lang.lang);
  const scenes = buildScenes({ sources: sceneSources, config: sceneConfig, lang: lang.lang,
    target: id => targets.get(id) ?? null, images, warn: msg => warn(lang.lang, msg) });
  await writePack(scenePack, scenes);
  const notes = scenes.reduce((n, d) => n + (d.notes?.length ?? 0), 0);
  console.log(`${scenePack}: ${scenes.filter(d => d._key.startsWith("!scenes!")).length} scenes, ${notes} notes`);
}

// 3. System packs (dnd5e data exported from Foundry, compiled as they are) ------------------
if ( !args["no-pack"] ) {
  for ( const [name, dir] of Object.entries(structure.systemPacks ?? {}) ) {
    const packDir = path.join(C.OUT_PACKS, name);
    await fs.rm(packDir, { recursive: true, force: true });
    await compilePack(path.join(C.ROOT, dir), packDir, { log: false });
    console.log(`${name}: compiled from ${dir}`);
  }
}

// 4. Images, ids, report ---------------------------------------------------------------------
const converted = await convertImages(images, warnings);
console.log(`assets: ${new Set(images.map(i => i.output)).size} images (${converted} converted)`);
await ids.save();
if ( warnings.length ) {
  console.log(`\n${warnings.length} warnings:`);
  for ( const w of warnings ) console.log(`  ${w}`);
}
