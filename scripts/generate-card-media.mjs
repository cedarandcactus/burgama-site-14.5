import sharp from 'sharp'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { projects } from '../lib/projects.ts'
import { ideas } from '../lib/editorial.ts'

const fontfile = resolve('public/fonts/cenura.otf')
const sources = {
  'wagner-wealth': '/work/wagner-wealth/a094.jpg',
  '10-pillar-productions': '/work/10-pillar-productions/web-10-pillar.jpg',
  'hush-hush-tan-social': '/work/hush-hush-tan/card-feed.jpg',
  smoothsailing: '/work/smoothsailing/card-home.jpg',
  'clement-local-search': '/work/clement-senior-solutions/web-clement.jpg',
  go2bites: '/work/go2bites/a153.jpg',
  cellinkey: '/work/cellinkey/a073.jpg',
  'hiking-pony': '/work/hiking-pony/photo-trio-latte.jpg',
  'harvest-dating': '/work/harvest-dating/pdf-6-4.jpg',
  avro: '/work/avro/topdown-drinks.jpg',
  'patent-earth': '/work/patent-earth/ad-numbers.jpg',
  'patent-earth-email': '/work/patent-earth-email/hero-dad.jpg',
  'matchday-email': '/work/matchday-email/hero-find-your-game.jpg',
  ollivate: '/work/ollivate/ad-vertical-ce-app.jpg',
  cloon: '/client-logos/cloon.png',
  matchday: '/work/matchday/card-merch.jpg',
  'matchday-local-seo': '/work/matchday-local-seo/web-austin.jpg',
  'matchday-meta-ads': '/work/matchday-meta-ads/free-game-code.jpg',
  'hush-hush-tan-seasonal': '/work/hush-hush-tan-seasonal/email-header.jpg',
  'hush-hush-tan-local-search': '/work/hush-hush-tan/gbp-austin.jpg',
  'matchday-social': '/work/matchday-social/profile-now.jpg',
  'avro-website': '/work/avro-website/shop-all.jpg',
  'hiking-pony-packaging': '/work/hiking-pony/sweet-cream-packaging.jpg',
  'hiking-pony-photography': '/work/hiking-pony/photo-mocha-styled.jpg',
  'hiking-pony-website': '/work/hiking-pony/web-home-hero.jpg',
  wurqly: '/work/wurqly/card-source.webp',
  'sidecar-spirits': '/work/sidecar-spirits/card-source.jpg',
  'wagner-founder-film': '/work/founder-films/wagner-wealth.jpg',
  'hiking-pony-founder-film': '/work/founder-films/hiking-pony.jpg',
  'cold-cycle-founder-video': '/work/founder-films/cold-cycle.jpg',
  'go2bites-packaging': '/work/go2bites/family-cinnamon-front.jpg',
  'go2bites-photography': '/work/go2bites/ingredient-pumpkin-spice.jpg',
  'go2bites-film-website': '/work/go2bites/film-go2bites.jpg',
  athletica: '/work/athletica/stadium-arrival.jpg',
}
// Designed cards (made by hand outside this script). Kept as is.
const designed = new Set(['harvest-dating'])
const existing = JSON.parse(await readFile('lib/card-image-metadata.json', 'utf8'))
const dimensions = {}
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

// Every work card shares one frame so card rows line up. Photos close to the
// frame are cropped to fill; logos, phone screens and other off-ratio sources
// sit whole on a soft blurred (or solid, for transparent logos) background.
const CARD_W = 1600
const CARD_H = 1100
const LOGO_BG = { r: 233, g: 239, b: 248, alpha: 1 }

// Photos and video stills that are wider than the frame: crop to fill instead of framing.
const coverSlugs = new Set(['hiking-pony-photography', 'wagner-founder-film', 'hiking-pony-founder-film', 'go2bites-film-website', 'hush-hush-tan-social', 'athletica'])
// Background colour for framed screens and ads, where the automatic pick (the image's own edge colour) is not right.
const backgrounds = {
  'hush-hush-tan': '#cdc2f1',
  'hush-hush-tan-local-search': '#cdc2f1',
  'clement-senior-solutions': '#0f3a52',
  'clement-local-search': '#f1e6d2',
  '10-pillar-productions': '#141414',
  'cold-cycle-founder-video': '#ece7df',
  'go2bites-packaging': '#1b2a4d',
  'reclaim-local-search': '#2f2456',
  'cellinkey-website': '#1d2a5c',
  'matchday-meta-ads': '#003326',
  'matchday-social': '#003326',
  'matchday-email': '#003326',
  'hiking-pony-website': '#efe4cf',
}
// Where to anchor a crop-to-fill when the centre cuts something off.
const positions = { 'hiking-pony-founder-film': 'left' }

async function edgeColour(sourceBuffer) {
  const { data, info } = await sharp(sourceBuffer).removeAlpha().resize(12, 12, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true })
  let r = 0, g = 0, b = 0, n = 0
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    if (x > 0 && x < info.width - 1 && y > 0 && y < info.height - 1) continue
    const i = (y * info.width + x) * 3
    r += data[i]; g += data[i + 1]; b += data[i + 2]; n++
  }
  r /= n; g /= n; b /= n
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b > 150
  const mix = (c) => Math.round(light ? c * 0.9 : c + (255 - c) * 0.1)
  return { r: mix(r), g: mix(g), b: mix(b), alpha: 1 }
}

const hex = (value) => ({ r: parseInt(value.slice(1, 3), 16), g: parseInt(value.slice(3, 5), 16), b: parseInt(value.slice(5, 7), 16), alpha: 1 })

async function framedCard(sourceBuffer, slug) {
  const meta = await sharp(sourceBuffer).metadata()
  const ratio = meta.width / meta.height
  if ((ratio >= 1.25 && ratio <= 1.6) || coverSlugs.has(slug)) return sharp(sourceBuffer).resize(CARD_W, CARD_H, { fit: 'cover', position: positions[slug] ?? 'centre' }).webp({ quality: 88 }).toBuffer()
  if (meta.hasAlpha) {
    const fg = await sharp(sourceBuffer).resize({ width: Math.round(CARD_W * 0.62), height: Math.round(CARD_H * 0.62), fit: 'inside' }).png().toBuffer()
    return sharp({ create: { width: CARD_W, height: CARD_H, channels: 4, background: LOGO_BG } }).composite([{ input: fg, gravity: 'centre' }]).flatten({ background: LOGO_BG }).webp({ quality: 88 }).toBuffer()
  }
  // Screens, ads and phone captures sit whole on a solid colour, with rounded corners and a soft shadow.
  const resized = await sharp(sourceBuffer).resize({ width: Math.round(CARD_W * 0.84), height: Math.round(CARD_H * 0.86), fit: 'inside', withoutEnlargement: false }).png().toBuffer()
  const { width, height } = await sharp(resized).metadata()
  const radius = 22
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" ry="${radius}"/></svg>`)
  const fg = await sharp(resized).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
  const left = Math.round((CARD_W - width) / 2)
  const top = Math.round((CARD_H - height) / 2)
  const shadow = await sharp({ create: { width: CARD_W, height: CARD_H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="rgba(0,0,0,0.32)"/></svg>`), left, top: Math.min(top + 18, CARD_H - height) }])
    .png().toBuffer().then(buffer => sharp(buffer).blur(26).png().toBuffer())
  const background = backgrounds[slug] ? hex(backgrounds[slug]) : await edgeColour(sourceBuffer)
  return sharp({ create: { width: CARD_W, height: CARD_H, channels: 4, background } })
    .composite([{ input: shadow, left: 0, top: 0 }, { input: fg, left, top }])
    .flatten({ background }).webp({ quality: 88 }).toBuffer()
}

async function textCard(title, framed) {
  const text = await sharp({ text: { text: `<span foreground="#95bce5">${escape(title)}</span>`, font: 'Cenura 64', fontfile, width: framed ? 1100 : 560, height: framed ? 700 : 400, align: 'centre', rgba: true } }).png().toBuffer()
  if (!framed) return sharp(text).webp({ quality: 88 }).toBuffer()
  return sharp({ create: { width: CARD_W, height: CARD_H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: text, gravity: 'centre' }]).webp({ quality: 88 }).toBuffer()
}

async function makeCard(destination, title, source, framed = false, slug = '') {
  const image = source
    ? framed
      ? await framedCard(await readFile(resolve(`public${source}`)), slug)
      : await sharp(await readFile(resolve(`public${source}`))).resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 88 }).toBuffer()
    : await textCard(title, framed)
  const metadata = await sharp(image).metadata()
  dimensions[destination] = { width: metadata.width, height: metadata.height }
  await writeFile(resolve(`public${destination}`), image)
  for (const width of [640, 960, 1440, 2400]) await sharp(image).resize(width).webp({ quality: 82 }).toFile(resolve(`public${destination.replace(/\.[^.]+$/, '')}-${width}.webp`))
}

await mkdir('public/work/cards', { recursive: true })
await mkdir('public/research/cards', { recursive: true })
for (const project of projects) {
  if (designed.has(project.slug)) { dimensions[project.cardImage] = existing[project.cardImage]; continue }
  await makeCard(project.cardImage, project.client, sources[project.slug] ?? project.heroMedia.src, true, project.slug)
  console.log(`Framed card: ${project.slug}`)
}
for (const idea of ideas) {
  await makeCard(`/research/cards/${idea.slug}.webp`, idea.title, idea.slug === 'wix-vs-vercel' ? '/images/research-built-or-build.png' : undefined)
}
await writeFile('lib/card-image-metadata.json', JSON.stringify(dimensions, null, 2) + '\n')
