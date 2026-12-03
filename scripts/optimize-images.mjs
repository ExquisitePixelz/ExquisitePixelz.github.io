// Converts every PNG/JPG/GIF in Assets/ to a web-sized .webp next to it,
// and records the size of every .webp/.svg so pages get width/height attributes.
//
// Run it after adding new pictures:   npm run images
// Then reference the .webp file in your project's front matter.

import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = "Assets";
const SKIP_DIRS = new Set(["ico"]);           // favicons stay as they are
const MAX_WIDTH = 1920;                        // still images
const MAX_WIDTH_ANIMATED = 720;                // GIFs become animated WebP
const SIZES_FILE = "src/_data/imageSizes.json";

sharp.cache(false);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) yield* walk(full);
    } else {
      yield full;
    }
  }
}

const toUrl = (p) => "/" + p.split(path.sep).join("/");
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1) + " MB";

let converted = 0;
for await (const file of walk(ROOT)) {
  const ext = path.extname(file).toLowerCase();
  if (![".png", ".jpg", ".jpeg", ".gif"].includes(ext)) continue;

  const target = file.slice(0, -ext.length) + ".webp";
  const [src, dst] = await Promise.all([stat(file), stat(target).catch(() => null)]);
  if (dst && dst.mtimeMs >= src.mtimeMs) continue; // already up to date

  const animated = ext === ".gif";
  await sharp(file, { animated, limitInputPixels: false })
    .resize({ width: animated ? MAX_WIDTH_ANIMATED : MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 80, effort: 4 })
    .toFile(target);

  const out = await stat(target);
  converted++;
  console.log(`${toUrl(file)}  ${mb(src.size)} -> ${mb(out.size)}`);
}

const sizes = {};
for await (const file of walk(ROOT)) {
  const ext = path.extname(file).toLowerCase();
  if (ext !== ".webp" && ext !== ".svg") continue;
  const meta = await sharp(file, { animated: true, limitInputPixels: false }).metadata();
  sizes[toUrl(file)] = { width: meta.width, height: meta.pageHeight || meta.height };
}
const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(SIZES_FILE, JSON.stringify(sorted, null, 2) + "\n");

console.log(`\nConverted ${converted} image(s). Recorded sizes for ${Object.keys(sizes).length} file(s) in ${SIZES_FILE}.`);
