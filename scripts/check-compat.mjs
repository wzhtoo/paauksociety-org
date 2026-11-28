import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'

// Verify the generated assets, since source-level fallbacks can be lost at build time.
const assets = path.resolve('dist/assets')
const files = fs.readdirSync(assets)
const failures = []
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
  })
  root.walkRules((rule) => {
    if (rule.selector.includes(':has('))
      failures.push(`${file}: :has() needs a state-class fallback`)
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
  })
}
if (!hasViewportFallback) failures.push('Generated mobile navigation is missing its vh fallback.')
if (!hasKeyboardFocus || !hasPointerFocusReset)
  failures.push('Generated CSS must preserve keyboard focus and suppress pointer-only focus rings.')
for (const [guard, passed] of Object.entries(adminGuards)) {
  if (!passed) failures.push(`Generated admin CSS is missing its mobile safeguard: ${guard}.`)
}
const html = fs.readFileSync('dist/index.html', 'utf8')
if (!/polyfills-[^"\s]+\.js/.test(html))
  failures.push('The production page does not load its compatibility polyfills.')
if (failures.length) throw new Error(failures.join('\n'))
console.log(
  'Compatibility check passed: safe CSS, viewport fallbacks, admin containment/cards, keyboard viewport, and bundled polyfills.',
)
