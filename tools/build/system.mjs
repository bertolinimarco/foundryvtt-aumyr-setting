/**
 * Game-system compendiums per language (content/system.yml): statistics from src/<system>,
 * name and description from the website sections that describe each document.
 */
import fs from "node:fs/promises";
import path from "node:path";
import * as C from "./config.mjs";
import { parseMarkdown, pageMarkdown } from "./parse.mjs";

const norm = s => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export async function loadSystemSources(config) {
  const out = {};
  for ( const [kind, pack] of Object.entries(config.packs) ) {
    const dir = path.join(C.ROOT, pack.source);
    const files = (await fs.readdir(dir)).filter(f => f.endsWith(".json"));
    out[kind] = await Promise.all(files.map(async f => JSON.parse(await fs.readFile(path.join(dir, f), "utf8"))));
  }
  return out;
}

/** Path of the first h2/h3 with this text in a tree, or null */
function findHeading(tree, text) {
  const n = norm(text);
  for ( const [i, h2] of tree.children.entries() ) {
    if ( norm(h2.text) === n ) return [i];
    for ( const [j, h3] of h2.children.entries() ) if ( norm(h3.text) === n ) return [i, j];
  }
  return null;
}

/** Same node in a translation, if the translated file has the same shape around it */
function localNode(refTree, tree, p) {
  if ( !tree || tree.children.length !== refTree.children.length ) return null;
  const h2 = tree.children[p[0]];
  if ( p.length === 1 ) return h2;
  if ( h2.children.length !== refTree.children[p[0]].children.length ) return null;
  return h2.children[p[1]];
}

/**
 * @param {object} o
 * @param {object} o.config        content/system.yml
 * @param {object} o.sources       documents per kind (loadSystemSources)
 * @param {object} o.lang          language entry from LANGUAGES
 * @param {(lang:object, file:string)=>Promise<string|null>} o.read   website file reader
 * @param {(file:string)=>{render:(md:string)=>string}} o.renderer   renderer bound to a website file
 * @param {(file:string, heading:string)=>{uuid:string, anchor?:string}|null} o.lookup  lore link index
 * @param {(key:string)=>string} o.stubId      stable id for a generated sheet (content/ids.json)
 * @param {(src:string)=>string} o.asset       website image → module path (queued for conversion)
 * @param {object} [o.rules]       content/rules/<lang>.yml "documents" (texts that are not on the website)
 * @param {object} [o.i18n]        lang/<lang>.json
 * @param {(msg:string)=>void} o.warn
 * @returns {Promise<Record<string, {docs:object[], translated:number, total:number, fallback:string[]}>>}
 */
export async function buildSystemPacks({ config, sources, lang, read, renderer, lookup, stubId, asset, warn, rules = {}, i18n = {} }) {
  const plain = renderer("README.md");
  /** Texts from content/rules: name, description, "Rules" box, activity and effect names */
  const applyRules = (doc, field, described) => {
    const r = rules[doc._id];
    if ( !r ) return;
    if ( !described && r.name ) doc.name = r.name;
    if ( !described && r.description ) foundry_set(doc, field, plain.render(r.description, { selfName: doc.name }));
    if ( r.rules ) {
      const title = i18n["AUMYR.Rules.Title"] ?? "Rules";
      const box = `<aside class="aumyr-callout aumyr-callout-rules"><p class="aumyr-callout-title">${title}</p>${plain.render(r.rules)}</aside>`;
      foundry_set(doc, field, `${foundry_get(doc, field) ?? ""}${box}`);
    }
    for ( const [id, name] of Object.entries(r.activities ?? {}) ) {
      const activity = doc.system?.activities?.[id];
      if ( activity ) activity.name = name;
    }
    for ( const effect of doc.effects ?? [] ) if ( r.effects?.[effect._id] ) effect.name = r.effects[effect._id];
  };
  /** References to the Italian system compendiums → the compendiums of this language */
  const localize = doc => JSON.parse(JSON.stringify(doc).replace(/Compendium\.aumyr\.aumyr-(items|npcs)-it\./g,
    (_, kind) => `Compendium.aumyr.aumyr-${kind}-${lang.lang}.`));
  // Trees of the describing files, reference and local
  const files = new Set([...config.sources, ...(config.stubs ?? []).map(s => s.source),
    ...Object.values(config.describedBy ?? {}).map(d => d.section ?? d.link)]);
  const trees = {};
  for ( const file of files ) {
    const ref = parseMarkdown((await read(C.REFERENCE, file)) ?? "");
    const loc = lang === C.REFERENCE ? ref : parseMarkdown((await read(lang, file)) ?? "");
    trees[file] = { ref, loc };
  }

  /** Where a document is described: {file, path, mode} */
  const describe = name => {
    const d = config.describedBy?.[name];
    if ( d ) {
      const file = d.section ?? d.link;
      const p = findHeading(trees[file].ref, d.heading);
      return p ? { file, path: p, mode: d.link ? "link" : "section", names: d.names } : null;
    }
    for ( const file of config.sources ) {
      const p = findHeading(trees[file].ref, name);
      if ( p ) return { file, path: p, mode: "section" };
    }
    return null;
  };

  const described = new Set(); // "file#path" of the sections that already have a sheet
  const out = {};
  for ( const [kind, pack] of Object.entries(config.packs) ) {
    const result = { docs: [], translated: 0, total: 0, fallback: [], stubs: 0 };
    for ( const src of sources[kind] ) {
      const doc = structuredClone(src);
      if ( doc._key.startsWith("!folders!") ) {
        doc.name = config.folders?.[doc._id]?.[lang.lang] ?? doc.name;
        result.docs.push(doc);
        continue;
      }
      result.total++;
      const where = describe(src.name);
      if ( !where ) {
        const r = rules[src._id];
        if ( !r?.name && (lang !== C.REFERENCE) ) {
          warn(`${kind}: "${src.name}" is not described on the website nor in content/rules/${lang.lang}.yml, kept as is`);
          result.fallback.push(src.name);
        }
        else result.translated++;
        applyRules(doc, pack.field, false);
        result.docs.push(doc);
        continue;
      }
      described.add(`${where.file}#${where.path.join(".")}`);
      const { ref, loc } = trees[where.file];
      // A sheet left in the parent folder of a stub source with subfolders goes into its section's folder
      const stub = (config.stubs ?? []).find(s => s.kind === kind && s.source === where.file && s.subfolders);
      if ( stub && (doc.folder === stub.folder) && (where.path.length === 2) ) {
        doc.folder = stubId(`stub:${kind}:${where.file}@${slug(ref.children[where.path[0]].text)}`);
      }
      const node = localNode(ref, loc, where.path);
      const used = node ?? where.path.reduce((n, i) => n.children[i], ref);
      if ( node || lang === C.REFERENCE ) result.translated++;
      else result.fallback.push(src.name);
      const page = { main: where.path, parts: [{ path: where.path, deep: true, heading: false }] };
      let html;
      if ( where.mode === "link" ) {
        const target = lookup(where.file, used.anchor ?? used.text);
        html = target ? `<p>@UUID[${target.uuid}${target.anchor ? `#${target.anchor}` : ""}]{${used.text}}</p>` : "";
      }
      else html = renderer(where.file).render(pageMarkdown(node ? loc : ref, page), { selfName: used.text });
      doc.name = where.names?.[lang.lang] ?? used.text;
      foundry_set(doc, pack.field, html);
      doc.flags = { ...doc.flags, [C.MODULE_ID]: { lang: lang.lang, source: where.file } };
      applyRules(doc, pack.field, true);
      result.docs.push(doc);
    }
    out[kind] = result;
  }

  // Embedded copies of compendium items (e.g. an item in an actor's inventory): same name and text
  const built = new Map(Object.values(out).flatMap(r => r.docs).map(d => [d._id, d]));
  for ( const [embeddedId, sourceId] of Object.entries(config.embedded ?? {}) ) {
    const source = built.get(sourceId);
    if ( !source ) continue;
    for ( const actor of out.npcs?.docs ?? [] ) {
      const item = actor.items?.find(i => i._id === embeddedId);
      if ( !item ) continue;
      item.name = source.name;
      item.system.description = structuredClone(source.system.description);
      for ( const effect of item.effects ?? [] ) {
        const translated = source.effects?.find(e => e._id === effect._id);
        if ( translated ) effect.name = translated.name;
      }
      for ( const [id, activity] of Object.entries(item.system?.activities ?? {}) ) {
        const translated = source.system?.activities?.[id];
        if ( translated ) activity.name = translated.name;
      }
    }
  }
  for ( const r of Object.values(out) ) r.docs = r.docs.map(localize);

  // Descriptive sheets for the sections that have none yet
  for ( const stub of config.stubs ?? [] ) {
    const result = out[stub.kind];
    const { ref, loc } = trees[stub.source];
    ref.children.forEach((h2, i) => {
      const sections = h2.children.length ? h2.children.map((_, j) => [i, j]) : [[i]];
      let folder = stub.folder;
      if ( stub.subfolders && h2.children.length ) {
        folder = stubId(`stub:${stub.kind}:${stub.source}@${slug(h2.text)}`);
        const localH2 = localNode(ref, loc, [i]);
        result.docs.push({ _id: folder, name: (localH2 ?? h2).text, type: stub.kind === "items" ? "Item" : "Actor",
          folder: stub.folder, sorting: "a", sort: (i + 1) * 1000, color: null, description: "",
          flags: { [C.MODULE_ID]: { stub: true } },
          ...STATS, _key: `!folders!${folder}` });
      }
      for ( const p of sections ) {
        if ( described.has(`${stub.source}#${p.join(".")}`) ) continue;
        const refNode = p.reduce((n, k) => n.children[k], ref);
        if ( (stub.skip ?? []).some(name => norm(name) === norm(refNode.text)) ) continue;
        const node = localNode(ref, loc, p);
        const id = stubId(`stub:${stub.kind}:${stub.source}#${slug(refNode.text)}`);
        const page = { main: p, parts: [{ path: p, deep: true, heading: false }] };
        const html = renderer(stub.source).render(pageMarkdown(node ? loc : ref, page), { selfName: (node ?? refNode).text });
        const image = firstImage(refNode);
        const name = (node ?? refNode).text;
        result.total++;
        result.stubs++;
        if ( node || lang === C.REFERENCE ) result.translated++;
        else result.fallback.push(refNode.text);
        result.docs.push(stub.kind === "items"
          ? itemStub({ id, name, html, img: image ? asset(image) : null, folder, lang, source: stub.source })
          : actorStub({ id, name, html, img: image ? asset(image) : null, folder, lang, source: stub.source }));
      }
    });
  }
  return out;
}

const STATS = { _stats: { coreVersion: "14.371", systemId: "dnd5e", systemVersion: "6.1.2" } };
const SOURCE = { custom: "", book: "Aumyr", page: "", license: "", rules: "2014", revision: 1 };
const slug = text => norm(text).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function firstImage(node) {
  for ( const line of node.body ) {
    const m = line.match(/!\[[^\]]*\]\((\/images\/[^)\s]+)\)/);
    if ( m ) return m[1];
  }
  return null;
}

function itemStub({ id, name, html, img, folder, lang, source }) {
  return {
    _id: id, name, type: "loot", img: img ?? "icons/svg/item-bag.svg", folder, sort: 0,
    system: { description: { value: html, chat: "" }, type: { value: "treasure", subtype: "" }, source: SOURCE,
      identifier: slug(name) },
    effects: [], ownership: { default: 0 },
    flags: { [C.MODULE_ID]: { lang, source, stub: true } }, ...STATS, _key: `!items!${id}`
  };
}

function actorStub({ id, name, html, img, folder, lang, source }) {
  const portrait = img ?? "icons/svg/mystery-man.svg";
  return {
    _id: id, name, type: "npc", img: portrait, folder, sort: 0,
    system: { details: { biography: { value: html, public: "" }, cr: 0 }, source: SOURCE },
    prototypeToken: { name, texture: { src: portrait } },
    items: [], effects: [], ownership: { default: 0 },
    flags: { [C.MODULE_ID]: { lang, source, stub: true } }, ...STATS, _key: `!actors!${id}`
  };
}

function foundry_get(obj, key) {
  return key.split(".").reduce((o, p) => o?.[p], obj);
}

function foundry_set(obj, key, value) {
  const parts = key.split(".");
  let o = obj;
  for ( const p of parts.slice(0, -1) ) o = (o[p] ??= {});
  o[parts.at(-1)] = value;
}
