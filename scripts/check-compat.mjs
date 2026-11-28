import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'

// Verify the generated assets, since source-level fallbacks can be lost at build time.
const assets = path.resolve('dist/assets')
const files = fs.readdirSync(assets)
const failures = []
const palette = new Map()
postcss.parse(fs.readFileSync('src/palette.css', 'utf8')).walkDecls((declaration) => {
  if (declaration.prop.startsWith('--')) palette.set(declaration.prop, declaration.value)
})
const resolvePalette = (value, depth = 0) =>
  depth > 8
    ? value
    : value.replace(/var\((--[\w-]+)\)/g, (reference, name) =>
        palette.has(name) ? resolvePalette(palette.get(name), depth + 1) : reference,
      )
// Transparent black is used by Tailwind's invisible shadow reset; visible dark paint is rejected.
const hasBlackPaint = (value) =>
  /\bblack\b/i.test(value) ||
  [...value.matchAll(/#([\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})\b/gi)].some(([, hex]) => {
    const channels = hex.length <= 4 ? [...hex].map((digit) => digit + digit).join('') : hex
    const alpha = channels.length === 8 ? parseInt(channels.slice(6), 16) : 255
    return (
      alpha > 0 && [0, 2, 4].every((start) => parseInt(channels.slice(start, start + 2), 16) <= 80)
    )
  })
let hasViewportFallback = false
let hasKeyboardFocus = false
let hasPointerFocusReset = false
const adminGuards = {
  fullWidth: false,
  noMobileOffset: false,
  mobileCards: false,
  keyboardViewport: false,
}
for (const file of files.filter((name) => name.endsWith('.css'))) {
  const root = postcss.parse(fs.readFileSync(path.join(assets, file), 'utf8'))
  root.walkAtRules((rule) => {
    if (['layer', 'property', 'theme', 'custom-variant', 'tailwind'].includes(rule.name))
      failures.push(`${file}: unsupported @${rule.name}`)
    if (rule.name === 'media' && /(?:width|height)\s*[<>]=/.test(rule.params))
      failures.push(`${file}: range media query requires a newer browser`)
    if (rule.name === 'media' && /prefers-color-scheme/.test(rule.params))
      failures.push(`${file}: device appearance must not override the fixed palette`)
  })
  root.walkRules((rule) => {
    if (rule.selector.includes(':has('))
      failures.push(`${file}: :has() needs a state-class fallback`)
    if (rule.selector.includes('data-theme'))
      failures.push(`${file}: selectable theme styles must not override the fixed palette`)
    if (rule.selector.includes('.mobile-nav'))
      rule.walkDecls('max-height', (declaration) => {
        if (declaration.value.includes('100vh')) hasViewportFallback = true
      })
    const is = (selector) => rule.selectors.includes(selector)
    if (is(':focus'))
      rule.walkDecls('outline', (declaration) => {
        if (declaration.value.includes('2px')) hasKeyboardFocus = true
      })
    if (is('[data-js-focus-visible] :focus:not([data-focus-visible-added])'))
      rule.walkDecls('outline', (declaration) => {
        if (['none', '0'].includes(declaration.value)) hasPointerFocusReset = true
      })
    if (is('.admin-app'))
      rule.walkDecls('width', (declaration) => {
        if (declaration.value === '100%') adminGuards.fullWidth = true
      })
    if (is('.admin-workspace'))
      rule.walkDecls('margin-left', (declaration) => {
        if (declaration.value === '0') adminGuards.noMobileOffset = true
      })
    if (is('.data-table') && rule.parent.type === 'atrule' && rule.parent.name === 'media')
      rule.walkDecls('min-width', (declaration) => {
        if (declaration.value === '0') adminGuards.mobileCards = true
      })
    if (is('.ui-modal-backdrop'))
      rule.walkDecls('height', (declaration) => {
        if (declaration.value.includes('--workspace-viewport-height'))
          adminGuards.keyboardViewport = true
      })
  })
  root.walkDecls((declaration) => {
    if (/\b(?:color-mix|oklch|oklab)\(/.test(declaration.value))
      failures.push(`${file}: modern colour function without a baseline fallback`)
    if (
      /^(?:background(?:-.+)?|(?:box|text)-shadow|border(?:-.+)?|outline(?:-.+)?)$/.test(
        declaration.prop,
      ) &&
      hasBlackPaint(resolvePalette(declaration.value))
    )
      failures.push(`${file}: black surface, border, overlay or shadow: ${declaration.toString()}`)
  })
}
if (!hasViewportFallback) failures.push('Generated mobile navigation is missing its vh fallback.')
if (!hasKeyboardFocus || !hasPointerFocusReset)
  failures.push('Generated CSS must preserve keyboard focus and suppress pointer-only focus rings.')
for (const [guard, passed] of Object.entries(adminGuards)) {
  if (!passed) failures.push(`Generated admin CSS is missing its mobile safeguard: ${guard}.`)
}
const html = fs.readFileSync('dist/index.html', 'utf8')
const browserColours = [...html.matchAll(/<meta[^>]+name="theme-color"[^>]+content="([^"]+)"/g)]
if (browserColours.length !== 1 || browserColours[0][1] !== palette.get('--color-ivory'))
  failures.push('Browser chrome colour must come from the shared ivory palette.')
if (!/polyfills-[^"\s]+\.js/.test(html))
  failures.push('The production page does not load its compatibility polyfills.')
if (failures.length) throw new Error(failures.join('\n'))
console.log(
  'Compatibility check passed: fixed monastery palette, safe CSS, mobile/keyboard fallbacks, and bundled polyfills.',
)
