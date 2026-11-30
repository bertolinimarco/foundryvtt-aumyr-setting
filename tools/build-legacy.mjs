/**
 * Build the last release of the v1 package (foundryvtt-aumyr-it) into dist-legacy/:
 * the v1 compendiums from src/legacy, their images from legacy/assets and a notice that points
 * the GM to the new "aumyr" module. See legacy/README.md.
 *
 *   npm run build:legacy
 */
import fs from "node:fs/promises";
import path from "node:path";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { ROOT, LEGACY_DIR } from "./build/config.mjs";

const OUT = path.join(ROOT, "dist-legacy");
const manifest = JSON.parse(await fs.readFile(path.join(ROOT, "module.json"), "utf8"));

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(path.join(OUT, "scripts"), { recursive: true });
await fs.copyFile(path.join(ROOT, "module.json"), path.join(OUT, "module.json"));
await fs.copyFile(path.join(ROOT, "legacy/notice.js"), path.join(OUT, "scripts/notice.js"));
await fs.symlink(path.join("..", "legacy", "assets"), path.join(OUT, "assets"));
for ( const pack of manifest.packs ) {
  await compilePack(path.join(LEGACY_DIR, pack.name), path.join(OUT, pack.path), { log: false });
  console.log(`${pack.name}: compiled`);
}
console.log(`dist-legacy: ${manifest.id} v${manifest.version}`);
