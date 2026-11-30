import { MODULE_ID } from "./settings.js";

/**
 * What can be imported: one compendium per language (aumyr-<kind>-<lang>). Items and NPCs exist
 * only in worlds of their game system (dnd5e), where Foundry loads their compendiums.
 */
export const KINDS = {
  lore: { perLanguage: true, label: "AUMYR.Panel.Kinds.Lore" },
  maps: { perLanguage: true, label: "AUMYR.Panel.Kinds.Maps" },
  cards: { perLanguage: true, label: "AUMYR.Panel.Kinds.Cards" },
  items: { perLanguage: true, label: "AUMYR.Panel.Kinds.Items" },
  npcs: { perLanguage: true, label: "AUMYR.Panel.Kinds.NPCs" }
};

/** @returns {CompendiumCollection|undefined} the compendium of a kind (undefined if not usable here) */
export function packFor(kind, lang) {
  const name = KINDS[kind].perLanguage ? `aumyr-${kind}-${lang}` : `aumyr-${kind}`;
  return game.packs.get(`${MODULE_ID}.${name}`);
}

/** The "Aumyr" root folder of the world for a document type (created on first import) */
async function rootFolder(type) {
  const existing = game.folders.find(f => (f.type === type) && f.getFlag(MODULE_ID, "root"));
  if ( existing ) return existing;
  return Folder.implementation.create({ name: "Aumyr", type, flags: { [MODULE_ID]: { root: true } } });
}

/**
 * Import compendiums into the world keeping their ids, so map notes and links between
 * journals keep working. Documents that already exist are replaced (ownership is preserved):
 * this is also how the language of imported contents is switched.
 * @param {string[]} kinds
 * @param {string} lang
 */
export async function importContent(kinds, lang) {
  let count = 0;
  for ( const kind of kinds ) {
    const pack = packFor(kind, lang);
    if ( !pack ) continue;
    const folder = await rootFolder(pack.documentName);
    const created = await pack.importAll({ folderId: folder.id, keepId: true, keepEmbeddedIds: true });
    count += created.length;
    if ( pack.documentName === "JournalEntry" ) await relinkToWorld(created);
    // Folders that already existed keep their old name: align them with this language
    const renames = pack.folders.filter(f => game.folders.get(f.id) && (game.folders.get(f.id).name !== f.name))
      .map(f => ({ _id: f.id, name: f.name }));
    if ( renames.length ) await Folder.implementation.updateDocuments(renames);
  }
  return count;
}

/**
 * Links between journals point to the compendium ("@UUID[Compendium.aumyr.aumyr-lore-it.JournalEntry.…]").
 * Once imported with the same ids they must point to the world copies instead.
 */
async function relinkToWorld(journals) {
  const source = `@UUID\\[Compendium\\.${MODULE_ID}\\.aumyr-lore-[a-z]+\\.JournalEntry\\.`;
  const test = new RegExp(source);
  const pattern = new RegExp(source, "g");
  for ( const journal of journals ) {
    const updates = journal.pages.filter(p => test.test(p.text?.content ?? ""))
      .map(p => ({ _id: p.id, "text.content": p.text.content.replace(pattern, "@UUID[JournalEntry.") }));
    if ( updates.length ) await journal.updateEmbeddedDocuments("JournalEntryPage", updates);
  }
}

/** World documents imported from this module, grouped by language: { it: { lore: 21, maps: 5 }, … } */
export function importedContent() {
  const out = {};
  const add = (doc, kind) => {
    const lang = doc.getFlag(MODULE_ID, "lang");
    if ( !lang ) return;
    out[lang] ??= { lore: 0, maps: 0, cards: 0, items: 0, npcs: 0 };
    out[lang][kind]++;
  };
  for ( const j of game.journal ) add(j, "lore");
  for ( const s of game.scenes ) add(s, "maps");
  for ( const c of game.cards ) add(c, "cards");
  for ( const i of game.items ) add(i, "items");
  for ( const a of game.actors ) add(a, "npcs");
  return out;
}

/** Re-import in `lang` every kind that is already in the world */
export async function switchLanguage(lang) {
  const kinds = new Set();
  for ( const counts of Object.values(importedContent()) ) {
    for ( const [kind, n] of Object.entries(counts) ) if ( n ) kinds.add(kind);
  }
  return importContent([...kinds], lang);
}
