/**
 * Stable document ids.
 *
 * content/ids.json maps a structural key to a Foundry id and is committed: once a key has an
 * id it never changes, so links and map notes in users' worlds keep working across releases.
 * New keys are seeded from the v1 compendium (same name → same id) or derived from the key.
 *
 * Keys:  "<source>"            JournalEntry      e.g. "geography/kessen"
 *        "<source>#<slug>"     JournalEntryPage  e.g. "geography/kessen#feldris" ("#" = first page)
 *        "<source>@<slug>"     JournalEntryCategory
 *        "folder:<name>"       Folder
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import YAML from "yaml";
import { IDS_FILE, LEGACY_DIR, ROOT } from "./config.mjs";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export function hashId(key) {
  const bytes = createHash("sha256").update(key).digest();
  let id = "";
  for ( let i = 0; i < 16; i++ ) id += ALPHABET[bytes[i] % ALPHABET.length];
  return id;
}

const norm = s => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

async function loadLegacy() {
  const dir = path.join(LEGACY_DIR, "aumyr-world");
  let files = [];
  try { files = await fs.readdir(dir); } catch { return { entries: [], folders: new Map() }; }
  const docs = await Promise.all(files.map(async f => JSON.parse(await fs.readFile(path.join(dir, f), "utf8"))));
  const folders = new Map(docs.filter(d => d._key.startsWith("!folders!")).map(d => [d._id, d]));
  const folderPath = id => {
    const names = [];
    for ( let f = folders.get(id); f; f = folders.get(f.folder) ) names.unshift(f.name);
    return names;
  };
  const entries = docs.filter(d => d._key.startsWith("!journal!")).map(d => ({
    id: d._id, name: norm(d.name), firstPage: d.pages[0]?._id, path: folderPath(d.folder).map(norm)
  }));
  return { entries, folders };
}

export async function createIdRegistry() {
  let ids = {};
  try { ids = JSON.parse(await fs.readFile(IDS_FILE, "utf8")); } catch {}
  const used = new Set(Object.values(ids));
  const legacy = await loadLegacy();
  const bridge = YAML.parse(await fs.readFile(path.join(ROOT, "content/legacy.yml"), "utf8").catch(() => "")) ?? {};
  const renames = bridge.renames ?? {};
  const added = [];

  const claim = (key, id) => {
    ids[key] = id;
    used.add(id);
    added.push(key);
    return id;
  };

  /** Legacy entry with this name, preferring one filed under `scope` (e.g. the region) */
  const findLegacy = (name, scope) => {
    const n = norm(renames[name] ?? name);
    const candidates = legacy.entries.filter(e => e.name === n);
    if ( scope ) {
      const scoped = candidates.filter(e => e.path.includes(norm(scope)));
      if ( scoped.length ) return scoped[0];
    }
    return candidates.length === 1 ? candidates[0] : null;
  };

  return {
    /** JournalEntry id: reuse the v1 entry with the same name (e.g. the region) */
    entry(key, name) {
      if ( ids[key] ) return ids[key];
      const hit = findLegacy(name, name);
      return claim(key, hit && !used.has(hit.id) ? hit.id : hashId(key));
    },
    /**
     * JournalEntryPage id: reuse the v1 entry id of the same place (map notes point there).
     * The first page of a journal reuses the page id of the v1 entry with the same name.
     */
    page(key, name, scope, { intro = false } = {}) {
      if ( ids[key] ) return ids[key];
      const hit = findLegacy(name, scope);
      const id = intro ? hit?.firstPage : hit?.id;
      return claim(key, id && !used.has(id) ? id : hashId(key));
    },
    other(key) {
      return ids[key] ?? claim(key, hashId(key));
    },
    get: key => ids[key],
    norm,
    bridge,
    /** v1 entries, to report what the generator does not cover yet */
    legacy,
    /** Keys that got a new id in this run (they must be committed with content/ids.json) */
    added,
    async save() {
      if ( !added.length ) return;
      const sorted = Object.fromEntries(Object.entries(ids).sort(([a], [b]) => a.localeCompare(b)));
      await fs.writeFile(IDS_FILE, `${JSON.stringify(sorted, null, 2)}\n`);
    }
  };
}
