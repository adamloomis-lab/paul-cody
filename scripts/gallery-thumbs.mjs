// Make a small copy of every gallery photo for the wall of snapshots, and record
// each photo's size so the page can reserve its space before it loads.
//   node scripts/gallery-thumbs.mjs
// Run it after adding gallery-*.webp files to public/images. The full-size
// file is still what opens in the lightbox.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve(import.meta.dirname, "../public/images");
const out = path.resolve(import.meta.dirname, "../src/data/gallery-sizes.json");
const sizes = {};

for (const file of fs.readdirSync(dir).filter((f) => /^gallery-.*\.webp$/.test(f) && !f.endsWith("-t.webp")).sort()) {
  const src = path.join(dir, file);
  const thumb = file.replace(/\.webp$/, "-t.webp");
  const info = await sharp(src).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 68 }).toFile(path.join(dir, thumb));
  sizes[`/images/${file}`] = { thumb: `/images/${thumb}`, w: info.width, h: info.height };
}

fs.writeFileSync(out, JSON.stringify(sizes, null, 2) + "\n");
console.log(`${Object.keys(sizes).length} thumbnails written`);
