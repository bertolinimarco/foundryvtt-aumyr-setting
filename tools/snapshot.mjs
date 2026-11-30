// One-off: extract the legacy LevelDB packs (v1.x) into src/legacy as JSON.
// Usage: node tools/snapshot.mjs [packsDir]
import { extractPack } from "@foundryvtt/foundryvtt-cli";
import fs from "node:fs/promises";
import path from "node:path";

const packsDir = path.resolve(process.argv[2] ?? "packs");
const outDir = path.resolve("src/legacy");
for (const name of await fs.readdir(packsDir)) {
  const src = path.join(packsDir, name);
  if (!(await fs.stat(src)).isDirectory()) continue;
  await extractPack(src, path.join(outDir, name), { clean: true, log: false });
  console.log(`extracted ${name}`);
}
