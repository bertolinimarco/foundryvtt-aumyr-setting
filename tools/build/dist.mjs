/**
 * dist/ is the installable module: Foundry's Data/modules/aumyr points here during development and
 * the release zip is made from it. It holds the generated module.json and links to the module folders.
 */
import fs from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";
import * as C from "./config.mjs";

const LINKED = ["scripts", "styles", "templates", "lang", "assets", "packs"];
const LANG_CODE = lang => lang.toUpperCase();

/** module.json for a version: language compendiums generated from LANGUAGES, release URLs */
export async function buildManifest(version = C.PACKAGE.version) {
  const manifest = structuredClone(C.MODULE);
  const own = { PLAYER: "OBSERVER", ASSISTANT: "OWNER" };
  const languagePacks = [];
  const TYPES = { lore: "JournalEntry", maps: "Scene", cards: "Cards" };
  const LABELS = { lore: "AUMYR.Packs.Lore", maps: "AUMYR.Packs.Maps", cards: "AUMYR.Packs.Cards" };
  for ( const kind of ["lore", "maps", "cards"] ) {
    for ( const { lang } of C.LANGUAGES ) {
      const i18n = JSON.parse(await fs.readFile(path.join(C.ROOT, "lang", `${lang}.json`), "utf8"));
      const key = LABELS[kind];
      languagePacks.push({
        name: C.packName(kind, lang),
        label: `${i18n[key] ?? `Aumyr ${kind}`} (${LANG_CODE(lang)})`,
        path: `packs/${C.packName(kind, lang)}`,
        type: TYPES[kind],
        ownership: own,
        flags: { aumyr: { lang } }
      });
    }
  }
  // Game-system compendiums (content/system.yml), one per language
  const system = YAML.parse(await fs.readFile(path.join(C.ROOT, "content/system.yml"), "utf8"));
  for ( const [kind, pack] of Object.entries(system.packs) ) {
    for ( const { lang } of C.LANGUAGES ) {
      const i18n = JSON.parse(await fs.readFile(path.join(C.ROOT, "lang", `${lang}.json`), "utf8"));
      languagePacks.push({
        name: C.packName(kind, lang),
        label: `Aumyr – ${i18n[pack.label] ?? kind} 5e (${LANG_CODE(lang)})`,
        path: `packs/${C.packName(kind, lang)}`,
        type: pack.type,
        system: system.system,
        ownership: own,
        flags: { aumyr: { lang } }
      });
    }
  }
  manifest.packs = [...languagePacks, ...manifest.packs];
  manifest.packFolders = [{ name: "Aumyr", sorting: "m", packs: manifest.packs.map(p => p.name) }];
  manifest.version = version;
  manifest.manifest = `${C.REPO_URL}/releases/latest/download/module.json`;
  manifest.download = `${C.REPO_URL}/releases/download/v${version}/${C.MODULE_ID}.zip`;
  return manifest;
}

export async function writeDist() {
  await fs.rm(C.OUT_DIST, { recursive: true, force: true });
  await fs.mkdir(C.OUT_DIST, { recursive: true });
  await fs.writeFile(path.join(C.OUT_DIST, "module.json"), `${JSON.stringify(await buildManifest(), null, 2)}\n`);
  for ( const dir of LINKED ) await fs.symlink(path.join("..", dir), path.join(C.OUT_DIST, dir));
  // The licenses travel with the module: the SRD's CC BY 4.0 asks for its attribution in the work itself
  await fs.copyFile(path.join(C.ROOT, "LICENSE.md"), path.join(C.OUT_DIST, "LICENSE.md"));
}
