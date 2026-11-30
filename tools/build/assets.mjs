/** Convert the website images used by the journals into optimised webp files inside the module. */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_WIDTH = 2000;

/**
 * @param {Map<string,string>} images  site path ("/images/x.png") → output file name ("x.webp")
 * @returns {Promise<number>} how many files were (re)generated
 */
export async function convertImages(images, publicDir, outDir, warnings) {
  await fs.mkdir(outDir, { recursive: true });
  let count = 0;
  for ( const [src, file] of images ) {
    const input = path.join(publicDir, src);
    const output = path.join(outDir, file);
    let inStat;
    try { inStat = await fs.stat(input); }
    catch { warnings.push(`[assets] missing image ${src}`); continue; }
    const outStat = await fs.stat(output).catch(() => null);
    if ( outStat && outStat.mtimeMs >= inStat.mtimeMs ) continue;
    await sharp(input).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(output);
    count++;
  }
  return count;
}
