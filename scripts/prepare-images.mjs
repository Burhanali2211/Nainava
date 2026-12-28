/**
 * Runs before every build and dev start (see package.json), so replacing a picture is all it takes.
 * For each photograph in images/karbala and images/shrines it records:
 *   - a fingerprint of the file, added to its address so browsers never show an old copy
 *   - its width, with a 640px copy for phones remade whenever the picture changes
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const SMALL = 640;
const read = (file) => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {});
const before = read("lib/photo-versions.json");
const versions = {};
const widths = {};

for (const folder of ["karbala", "shrines"]) {
  mkdirSync(`public/images/small/${folder}`, { recursive: true });
  for (const name of readdirSync(`public/images/${folder}`).filter((f) => f.endsWith(".jpg")).sort()) {
    const path = `/images/${folder}/${name}`;
    const bytes = readFileSync(`public${path}`);
    versions[path] = createHash("md5").update(bytes).digest("hex").slice(0, 8);
    const { width } = await sharp(bytes).metadata();
    if (width <= SMALL) continue;
    widths[path] = width;
    const small = `public/images/small/${folder}/${name}`;
    if (before[path] === versions[path] && existsSync(small)) continue;
    await sharp(bytes).resize(SMALL).jpeg({ quality: 76, progressive: true, mozjpeg: true }).toFile(small);
  }
}

// Single pictures kept directly in images/ (the portrait on the About page) only need the fingerprint
for (const name of ["developer-portrait-soft.webp"]) {
  versions[`/images/${name}`] = createHash("md5").update(readFileSync(`public/images/${name}`)).digest("hex").slice(0, 8);
}

writeFileSync("lib/photo-widths.json", JSON.stringify(widths, null, 1) + "\n");
writeFileSync("lib/photo-versions.json", JSON.stringify(versions, null, 1) + "\n");
