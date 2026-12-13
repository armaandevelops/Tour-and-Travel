/**
 * OPTIMIZE THE PHOTOS IN /assets (run: npm run optimize-images)
 * -------------------------------------------------------------
 * Resizes and re-compresses every JPEG in /assets **in place**, so
 * the site loads fast without changing any code (images.js keeps
 * pointing at the same file names).
 *
 * • Your original files are copied to /assets-originals the first
 *   time (and refreshed automatically whenever you drop in a newer,
 *   bigger photo with the same name).
 * • Already-optimized files are skipped, so it is safe to re-run.
 * • EXIF rotation is baked in, so phone photos always display the
 *   right way up.
 *
 * Sizes: hero → 1920px wide, dim banner backgrounds → 1600px,
 * card images → 1000px, all at JPEG quality 72–75 (visually
 * identical, a fraction of the weight).
 */
import { readdir, stat, mkdir, copyFile, rename, unlink, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'assets')
const BACKUP = path.join(ROOT, 'assets-originals')

/** width/height caps per usage; anything else is treated as a card image */
const RULES = [
  { maxW: 1920, maxH: 1440, quality: 74, files: ['mountains for hero section.jpg'] },
  { maxW: 1600, maxH: 1200, quality: 72, files: ['fleet2.jpg', 'tempo traveller.jpg'] },
]
const CARD = { maxW: 1000, maxH: 1400, quality: 75 }
const SKIP_IF = { bytes: 500 * 1024 } // "already small enough" threshold

const fmt = (b) => `${(b / 1024 / 1024).toFixed(2)} MB`

/** Windows can briefly lock files (antivirus / explorer) — retry the swap,
 *  falling back to delete-then-rename if the overwrite stays blocked. */
async function replaceFile(from, to) {
  let lastErr
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      await rename(from, to)
      return
    } catch (err) {
      lastErr = err
      try {
        await unlink(to)
      } catch {
        /* destination may already be gone */
      }
      await new Promise((r) => setTimeout(r, 250 * attempt))
    }
  }
  throw lastErr
}
const ruleFor = (name) => RULES.find((r) => r.files.includes(name)) ?? CARD

const entries = (await readdir(SRC)).filter((n) => /\.jpe?g$/i.test(n) && !/\.tmp\.jpg$/i.test(n))
await mkdir(BACKUP, { recursive: true })

let before = 0
let after = 0
const rows = []

for (const name of entries) {
  const file = path.join(SRC, name)
  const meta = await stat(file)
  const rule = ruleFor(name)

  // keep a copy of the true original (refresh it if a bigger photo
  // with the same name was dropped in since the last run)
  const backupFile = path.join(BACKUP, name)
  const backupSize = await stat(backupFile).then((s) => s.size).catch(() => 0)
  if (meta.size > backupSize) await copyFile(file, backupFile)

  // Read fully into memory first, so no file handle stays open on the
  // original while we swap the optimized version in (Windows locks it).
  const buf = await readFile(file)
  const image = sharp(buf)
  const info = await image.metadata()
  const w = info.width ?? 0
  const h = info.height ?? 0

  if (meta.size <= SKIP_IF.bytes && w <= rule.maxW && h <= rule.maxH) {
    rows.push({ name, size: fmt(meta.size), note: 'already optimized' })
    before += meta.size
    after += meta.size
    continue
  }

  const tmp = `${file}.tmp.jpg`
  await sharp(buf)
    .rotate() // bake in EXIF orientation
    .resize({ width: rule.maxW, height: rule.maxH, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: rule.quality, mozjpeg: true, progressive: true })
    .toFile(tmp)
  await replaceFile(tmp, file)

  const newSize = (await stat(file)).size
  before += meta.size
  after += newSize
  rows.push({
    name,
    size: `${fmt(meta.size)} → ${fmt(newSize)}`,
    note: `${w}×${h} → ${info.width ? '' : ''}${rule.maxW}px max`,
  })
}

for (const r of rows) console.log(`${r.name.padEnd(36)} ${r.size.padEnd(24)} ${r.note}`)
console.log(`\nTOTAL ${fmt(before)} → ${fmt(after)}  (saved ${fmt(before - after)}, ${Math.round((1 - after / before) * 100)}%)`)
