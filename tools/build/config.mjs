import path from "node:path";
import fs from "node:fs/promises";

export const ROOT = path.resolve(import.meta.dirname, "../..");
/** Source manifest of the v2 module. The root module.json is the legacy v1 package (see legacy/README.md). */
export const MODULE = JSON.parse(await fs.readFile(path.join(ROOT, "src/module.json"), "utf8"));
export const PACKAGE = JSON.parse(await fs.readFile(path.join(ROOT, "package.json"), "utf8"));
export const REPO_URL = "https://github.com/bertolinimarco/foundryvtt-aumyr-setting";
export const MODULE_ID = MODULE.id;

/** Website sources (aumyr-rpg-setting/docs). Override with AUMYR_SITE=/path/to/docs */
export const SITE_DIR = path.resolve(process.env.AUMYR_SITE ?? path.join(ROOT, "../aumyr-rpg-setting/docs"));
export const SITE_URL = "https://www.aumyr.world";

/** Content languages. `dir` is the website locale folder, the first one is the reference language. */
export const LANGUAGES = [
  { lang: "it", dir: "" },
  { lang: "en", dir: "en" },
  { lang: "fr", dir: "fr" }
];
export const REFERENCE = LANGUAGES[0];

export const OUT_JSON = path.join(ROOT, "build/json");
export const OUT_PACKS = path.join(ROOT, "packs");
/** The installable module: generated module.json + links to the module folders (Foundry points here) */
export const OUT_DIST = path.join(ROOT, "dist");
export const OUT_ASSETS = path.join(ROOT, "assets/site");
export const IDS_FILE = path.join(ROOT, "content/ids.json");
export const STRUCTURE_FILE = path.join(ROOT, "content/structure.yml");
export const LEGACY_DIR = path.join(ROOT, "src/legacy");

export const packName = (base, lang) => `aumyr-${base}-${lang}`;
export const assetPath = file => `modules/${MODULE_ID}/assets/site/${file}`;
