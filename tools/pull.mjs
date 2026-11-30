/**
 * Bring back into src/ the compendiums edited inside Foundry (maps, notes, dnd5e items and actors).
 *
 *   npm run pull                 every pullable compendium
 *   npm run pull -- aumyr-items  only some of them
 *
 * Lore journals are generated from the website and cannot be pulled: edit the Markdown instead.
 * Scenes, items and NPCs are pulled from the Italian compendiums, the other languages are rebuilt
 * from them. Names and descriptions of items and NPCs come from the website (content/system.yml).
 */
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { extractPack } from "@foundryvtt/foundryvtt-cli";
import { OUT_PACKS, ROOT } from "./build/config.mjs";

const PULLABLE = {
  "aumyr-maps-it": "src/scenes",
  "aumyr-items-it": "src/dnd5e/items",
  "aumyr-npcs-it": "src/dnd5e/npcs"
};

const requested = process.argv.slice(2);
for ( const name of requested ) {
  if ( !PULLABLE[name] ) {
    console.error(`"${name}" cannot be pulled. Pullable: ${Object.keys(PULLABLE).join(", ")}`);
    process.exit(1);
  }
}

/** Scenes are system agnostic: drop the system stamp Foundry adds when they are edited in a world */
function stripSystem(doc) {
  if ( Array.isArray(doc) ) return doc.forEach(stripSystem);
  if ( !doc || typeof doc !== "object" ) return;
  if ( "systemId" in doc ) Object.assign(doc, { systemId: null, systemVersion: null });
  Object.values(doc).forEach(stripSystem);
}

const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "aumyr-pull-"));
try {
  for ( const name of requested.length ? requested : Object.keys(PULLABLE) ) {
    const source = path.join(OUT_PACKS, name);
    if ( !(await fs.stat(source).catch(() => null)) ) { console.warn(`${name}: not built, skipped`); continue; }
    // Work on a copy: Foundry may keep the LevelDB open (LOCK)
    const copy = path.join(tmp, name);
    await fs.cp(source, copy, { recursive: true });
    await fs.rm(path.join(copy, "LOCK"), { force: true });
    const target = path.join(ROOT, PULLABLE[name]);
    await extractPack(copy, target, {
      clean: true,
      log: false,
      transformEntry: async doc => { if ( name.startsWith("aumyr-maps") ) stripSystem(doc); }
    });
    const files = (await fs.readdir(target)).length;
    console.log(`${name} → ${PULLABLE[name]} (${files} files)`);
  }
}
finally {
  await fs.rm(tmp, { recursive: true, force: true });
}
console.log("Review with git diff, then commit. Close the world in Foundry before pulling for the latest changes.");
