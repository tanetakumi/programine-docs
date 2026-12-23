import { readdir, rename, unlink } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const MAX_WIDTH = 1280
const WEBP_QUALITY = 85
const CONVERT_EXTS = new Set(['.png', '.jpg', '.jpeg'])

async function collectFiles(target) {
  const entries = await readdir(target, { withFileTypes: true }).catch(() => null)
  if (!entries) return [target]
  const files = []
  for (const entry of entries) {
    const full = path.join(target, entry.name)
    if (entry.isDirectory()) files.push(...(await collectFiles(full)))
    else if (entry.isFile()) files.push(full)
  }
  return files
}

async function optimize(file) {
  const ext = path.extname(file).toLowerCase()
  if (!CONVERT_EXTS.has(ext) && ext !== '.webp') return false

  const image = sharp(file).rotate()
  const meta = await image.metadata()
  const needsResize = (meta.width ?? 0) > MAX_WIDTH

  if (ext === '.webp' && !needsResize) return false

  const out = ext === '.webp' ? `${file}.tmp` : file.slice(0, -ext.length) + '.webp'
  const pipeline = needsResize ? image.resize({ width: MAX_WIDTH, withoutEnlargement: true }) : image
  await pipeline.webp({ quality: WEBP_QUALITY }).toFile(out)

  if (ext === '.webp') {
    await rename(out, file)
  } else {
    await unlink(file)
  }
  return true
}

const targets = process.argv.slice(2)
const roots = targets.length > 0 ? targets : ['src/assets']
let count = 0
for (const root of roots) {
  for (const file of await collectFiles(root)) {
    if (await optimize(file)) count++
  }
}
console.log(`Optimized ${count} image(s).`)
