#!/usr/bin/env node
/**
 * optimize-images.mjs
 *
 * Downloads Pexels stock photos, resizes them, and converts to WebP.
 * Reads from scripts/image-manifest.mjs → writes to public/images/{category}/{id}.webp
 *
 * Usage:
 *   node scripts/optimize-images.mjs                   # process all images
 *   node scripts/optimize-images.mjs --category menu   # one category
 *   node scripts/optimize-images.mjs --id 302899       # one image (all categories it appears in)
 *   node scripts/optimize-images.mjs --url https://images.pexels.com/photos/12345/... --category menu
 *
 * The --url flag lets you add a brand-new Pexels photo that isn't in the manifest yet.
 * It will download, process, and save the file. Remember to then add the entry to
 * scripts/image-manifest.mjs so subsequent runs include it.
 */

import { createRequire } from 'module'
import { readFileSync, mkdirSync, statSync, existsSync } from 'fs'
import { resolve, dirname, join } from 'path'
import { fileURLToPath } from 'url'

const require = createRequire(import.meta.url)
const sharp = require('sharp')

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const PUBLIC_IMAGES = join(ROOT, 'public', 'images')

// ── Argument parsing ────────────────────────────────────────────────────────

const args = process.argv.slice(2)

function getArg(flag) {
  const idx = args.indexOf(flag)
  return idx !== -1 ? args[idx + 1] : null
}

const filterCategory = getArg('--category')
const filterId       = getArg('--id') ? Number(getArg('--id')) : null
const adHocUrl       = getArg('--url')
const adHocCategory  = getArg('--category') // reused
const adHocWidth     = getArg('--width')  ? Number(getArg('--width'))  : 800
const adHocHeight    = getArg('--height') ? Number(getArg('--height')) : 600
const adHocQuality   = getArg('--quality')? Number(getArg('--quality')): 82
const skipExisting   = args.includes('--skip-existing')

// ── Load manifest ───────────────────────────────────────────────────────────

const { images: allImages } = await import('./image-manifest.mjs')

// Build the work list
let workList

if (adHocUrl && adHocCategory) {
  // One-off ad-hoc URL — extract Pexels ID from URL if possible
  const match = adHocUrl.match(/photos\/(\d+)\//)
  const id = match ? Number(match[1]) : 0
  workList = [{ id, category: adHocCategory, width: adHocWidth, height: adHocHeight, quality: adHocQuality, url: adHocUrl }]
} else {
  workList = allImages.filter(img => {
    if (filterCategory && img.category !== filterCategory) return false
    if (filterId       && img.id       !== filterId)       return false
    return true
  })
}

// ── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Build the Pexels download URL.
 * We request at 1.5× the target width for better source quality, capped at 2400.
 */
function pexelsUrl(id, targetWidth) {
  const downloadWidth = Math.min(Math.ceil(targetWidth * 1.5), 2400)
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${downloadWidth}`
}

function formatBytes(bytes) {
  if (bytes < 1024)       return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function getFileSize(filePath) {
  try { return statSync(filePath).size } catch { return 0 }
}

// ── Main ────────────────────────────────────────────────────────────────────

console.log(`\n📦  optimize-images`)
console.log(`    Output → ${PUBLIC_IMAGES}`)
if (filterCategory) console.log(`    Filter → category: ${filterCategory}`)
if (filterId)       console.log(`    Filter → id: ${filterId}`)
if (skipExisting)   console.log(`    Mode   → skipping already-downloaded images`)
console.log(`    Total  → ${workList.length} image(s) to process\n`)

let processed = 0
let skipped   = 0
let errors    = 0
let totalSaved = 0  // bytes saved vs raw download

for (const img of workList) {
  const outDir  = join(PUBLIC_IMAGES, img.category)
  const outFile = join(outDir, `${img.id}.webp`)
  const label   = `${img.category}/${img.id}.webp`

  // Skip if already exists and --skip-existing
  if (skipExisting && existsSync(outFile)) {
    console.log(`  ⏭  ${label} (exists, skipped)`)
    skipped++
    continue
  }

  // Ensure output directory
  mkdirSync(outDir, { recursive: true })

  const sourceUrl = img.url ?? pexelsUrl(img.id, img.width)

  try {
    // 1. Download
    process.stdout.write(`  ⬇  ${label} ← downloading... `)
    const response = await fetch(sourceUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; image-optimizer/1.0)' }
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`)
    }

    const arrayBuffer = await response.arrayBuffer()
    const inputBuffer = Buffer.from(arrayBuffer)
    const inputSize   = inputBuffer.length
    process.stdout.write(`${formatBytes(inputSize)} → `)

    // 2. Resize + convert to WebP
    await sharp(inputBuffer)
      .resize(img.width, img.height, { fit: 'cover', position: 'centre' })
      .webp({ quality: img.quality })
      .toFile(outFile)

    const outputSize = getFileSize(outFile)
    const saved      = inputSize - outputSize
    totalSaved += saved

    const pct = ((saved / inputSize) * 100).toFixed(0)
    console.log(`${formatBytes(outputSize)} (${pct}% smaller) ✓`)
    processed++

  } catch (err) {
    console.log(`\n  ✗  ${label} — ${err.message}`)
    errors++
  }
}

// ── Summary ──────────────────────────────────────────────────────────────────

console.log('\n─────────────────────────────────────')
console.log(`  ✅  ${processed} processed`)
if (skipped > 0)  console.log(`  ⏭   ${skipped} skipped (already exist)`)
if (errors > 0)   console.log(`  ❌  ${errors} errors`)
if (totalSaved > 0) console.log(`  💾  ~${formatBytes(totalSaved)} saved vs raw source`)
console.log('─────────────────────────────────────\n')

if (errors > 0) process.exit(1)
