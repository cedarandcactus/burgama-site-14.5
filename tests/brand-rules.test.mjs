import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import postcss from 'postcss'
import { ideas, getResearchIndexIdeas } from '../lib/editorial.ts'

const read = path => readFileSync(path, 'utf8')
const css = postcss.parse(read('app/globals.css'))

function declaration(selector, property) {
  let value
  css.walkRules(selector, rule => rule.walkDecls(property, decl => { value = decl.value }))
  return value
}

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? sourceFiles(path) : /\.(css|tsx)$/.test(path) ? [path] : []
  })
}

test('site UI does not reintroduce white or the former off-white values', () => {
  for (const path of [...sourceFiles('app'), ...sourceFiles('components')]) {
    assert.doesNotMatch(read(path), /#fff(?:fff)?\b|#f0f0(?:fa|eb)\b|(?:background|color|fill|stroke):\s*white\b|\b(?:bg|text)-white\b/i, path)
  }
  assert.equal(declaration(':root', '--palette-soft-white'), 'var(--palette-blue-slate)')
})

test('button hover reverses the local surface pair instead of reducing opacity', () => {
  const selector = '#main .pill:hover:not(:disabled)'
  assert.equal(declaration(selector, 'background'), 'var(--action-ink)')
  assert.equal(declaration(selector, 'color'), 'var(--action-surface)')
  assert.equal(declaration(selector, 'opacity'), '1')
  assert.match(read('app/globals.css'), /--action-ink: var\(--studio-ink\)/)
  assert.match(read('app/globals.css'), /--action-surface: var\(--studio-surface\)/)
})

test('research cards remain content-led without repeated thumbnail branding', () => {
  const card = read('components/research-card.tsx')
  assert.doesNotMatch(card, /EditorialArtwork|<img|<Image|artworkSignature/)
  assert.match(card, /idea\.title/)
  assert.match(card, /idea\.categories/)
})

test('filled service and article cards have no resting border', () => {
  for (const [path, selector] of [
    ['app/services/services.module.css', '.indexLink'],
    ['components/research-index.module.css', '.ideaLink'],
  ]) {
    let border
    postcss.parse(read(path)).walkRules(selector, rule => rule.walkDecls('border', decl => { border = decl.value }))
    assert.equal(border, '0', path)
  }
})

test('research uses descending issue priority without mutating shared article order', () => {
  const original = ideas.map(idea => idea.slug)
  const ordered = getResearchIndexIdeas()
  assert.equal(ordered.length, ideas.length)
  assert.deepEqual(ideas.map(idea => idea.slug), original)
  assert.deepEqual(ordered.map(idea => Number(idea.issue)), ideas.map(idea => Number(idea.issue)).sort((a, b) => b - a))
  assert.match(read('app/research/page.tsx'), /getResearchIndexIdeas\(\)\.map/)
})

test('article CTAs remain part of one accessible link and widths respect reduced motion', () => {
  const card = read('components/research-card.tsx')
  assert.match(card, /read article/)
  assert.match(card, /<span className=\{`\$\{styles\.toolAction\}/)
  assert.doesNotMatch(card, /<button/)
  const styles = read('components/research-index.module.css')
  assert.match(styles, /grid-template-columns 560ms/)
  assert.match(styles, /prefers-reduced-motion: reduce/)
  assert.match(styles, /:focus-visible/)
})

test('visibility check keeps the light blue page background', () => {
  let surface
  postcss.parse(read('app/ai-visibility-check/page.module.css')).walkRules('.page:global(.studio-page)', rule => rule.walkDecls('--studio-surface', decl => { surface = decl.value }))
  assert.equal(surface, 'var(--palette-powder)')
})

test('brand decisions are retained for future changes', () => {
  const instructions = read('AGENTS.md')
  assert.match(instructions, /ask for confirmation twice/)
  assert.match(instructions, /SOLID on hover/)
  assert.match(instructions, /Do not introduce white or off-white/)
})
