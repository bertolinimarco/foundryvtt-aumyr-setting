/** Image conversion: website/repository images → optimised webp inside the module. */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * @typedef {object} ImageJob
 * @property {string} input        absolute source path
 * @property {string} output       absolute destination path (.webp)
 * @property {number} [width]      maximum width (no upscaling); omit to keep the original size
 * @property {number} [height]     exact height, crops to cover (thumbnails)
 */

/** @returns {Promise<number>} how many files were (re)generated */
export async function convertImages(jobs, warnings) {
  let count = 0;
  const seen = new Set();
  for ( const job of jobs ) {
    if ( seen.has(job.output) ) continue;
    seen.add(job.output);
    const inStat = await fs.stat(job.input).catch(() => null);
    if ( !inStat ) { warnings.push(`[assets] missing image ${job.input}`); continue; }
    const outStat = await fs.stat(job.output).catch(() => null);
    if ( outStat && outStat.mtimeMs >= inStat.mtimeMs ) continue;
    await fs.mkdir(path.dirname(job.output), { recursive: true });
    let img = sharp(job.input, { limitInputPixels: false });
    if ( job.width && job.height ) img = img.resize({ width: job.width, height: job.height, fit: "cover" });
    else if ( job.width ) img = img.resize({ width: job.width, withoutEnlargement: true });
    await img.webp({ quality: job.height ? 70 : 80 }).toFile(job.output);
    count++;
  }
  return count;
}
