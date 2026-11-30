/** Scenes: one copy per language of src/scenes, with translated names, backgrounds and notes. */
import fs from "node:fs/promises";
import path from "node:path";
import * as C from "./config.mjs";

export async function loadSceneSources() {
  const dir = path.join(C.ROOT, "src/scenes");
  const files = (await fs.readdir(dir)).filter(f => f.endsWith(".json"));
  return Promise.all(files.map(async f => JSON.parse(await fs.readFile(path.join(dir, f), "utf8"))));
}

/**
 * @param {object} o
 * @param {object[]} o.sources              documents from src/scenes
 * @param {object} o.config                 content/scenes.yml
 * @param {string} o.lang
 * @param {(id:string)=>({entryId:string, pageId:string|null}|null)} o.target  v1 note target → lore document
 * @param {object[]} o.images               ImageJob list to append to
 * @param {(msg:string)=>void} o.warn
 */
export function buildScenes({ sources, config, lang, target, images, warn }) {
  const docs = [];
  for ( const src of sources ) {
    const doc = structuredClone(src);
    if ( doc._key.startsWith("!folders!") ) {
      doc.name = config.folders?.[doc._id]?.[lang] ?? doc.name;
      docs.push(doc);
      continue;
    }
    const cfg = config.scenes?.[doc._id];
    if ( !cfg ) warn(`scene "${doc.name}" (${doc._id}) has no entry in content/scenes.yml`);
    doc.name = cfg?.name?.[lang] ?? doc.name;
    doc.navName = "";

    // Background (first level) and thumbnail
    const bg = cfg?.background?.[lang];
    if ( bg ) {
      const input = bg.startsWith("site:") ? path.join(C.SITE_DIR, ".vuepress/public", bg.slice(5)) : path.join(C.ROOT, bg);
      const file = `maps/${path.basename(bg, path.extname(bg))}.webp`;
      images.push({ input, output: path.join(C.OUT_ASSETS, file) });
      for ( const level of doc.levels ?? [] ) level.background.src = C.assetPath(file);
      const thumb = `thumbs/${doc._id}-${lang}.webp`;
      images.push({ input, output: path.join(C.OUT_ASSETS, thumb), width: 300, height: 200 });
      doc.thumb = C.assetPath(thumb);
    }
    else doc.thumb = null;

    // Notes → page of the lore pack in the same language (ids are shared by all languages)
    doc.notes = (doc.notes ?? []).flatMap(note => {
      const t = note.entryId ? target(note.entryId) : null;
      if ( note.entryId && !t ) {
        warn(`scene "${doc.name}": note ${note._id} points to unknown v1 entry ${note.entryId}, dropped`);
        return [];
      }
      if ( t ) Object.assign(note, { entryId: t.entryId, pageId: t.pageId });
      return [note];
    });
    doc.flags = { ...doc.flags, [C.MODULE_ID]: { lang } };
    docs.push(doc);
  }
  return docs;
}
