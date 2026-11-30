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
 * @param {(msg:string)=>void} o.warn
 * @returns {Promise<Record<string, {docs:object[], translated:number, total:number, fallback:string[]}>>}
 */
export async function buildSystemPacks({ config, sources, lang, read, renderer, lookup, warn }) {
  // Trees of the describing files, reference and local
  const files = new Set([...config.sources, ...Object.values(config.describedBy ?? {}).map(d => d.section ?? d.link)]);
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

  const out = {};
  for ( const [kind, pack] of Object.entries(config.packs) ) {
    const result = { docs: [], translated: 0, total: 0, fallback: [] };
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
        warn(`${kind}: "${src.name}" is not described on the website, kept as is`);
        result.fallback.push(src.name);
        result.docs.push(doc);
        continue;
      }
      const { ref, loc } = trees[where.file];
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
      else html = renderer(where.file).render(pageMarkdown(node ? loc : ref, page));
      doc.name = where.names?.[lang.lang] ?? used.text;
      foundry_set(doc, pack.field, html);
      doc.flags = { ...doc.flags, [C.MODULE_ID]: { lang: lang.lang, source: where.file } };
      result.docs.push(doc);
    }
    out[kind] = result;
  }
  return out;
}

function foundry_set(obj, key, value) {
  const parts = key.split(".");
  let o = obj;
  for ( const p of parts.slice(0, -1) ) o = (o[p] ??= {});
  o[parts.at(-1)] = value;
}
