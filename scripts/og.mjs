/**
 * Renders public/og-image.svg → public/og-image.png (1200×630).
 *
 * WhatsApp, LinkedIn and X will not render an SVG link preview, so the raster
 * version is what actually gets shared. Run after editing the SVG:
 *
 *   npm install --no-save sharp
 *   node scripts/og.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'public', 'og-image.svg')
const out = join(root, 'public', 'og-image.png')

const png = await sharp(readFileSync(src), { density: 144 })
  .resize(1200, 630, { fit: 'fill' })
  .png({ compressionLevel: 9 })
  .toBuffer()

writeFileSync(out, png)
console.log(`Wrote ${out} (${(png.length / 1024).toFixed(1)} kB)`)
