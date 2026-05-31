/**
 * Generate PWA icons from public/icons/icon.svg
 * Requires: npm install -D sharp
 * Run: node scripts/generate-icons.js
 */
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(__dirname, '../public/icons/icon.svg');
const out = path.join(__dirname, '../public/icons');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

for (const size of sizes) {
  await sharp(src)
    .resize(size, size)
    .png()
    .toFile(path.join(out, `icon-${size}.png`));
  console.log(`Generated icon-${size}.png`);
}
