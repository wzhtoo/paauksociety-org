import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'

// Verify the generated assets, since source-level fallbacks can be lost at build time.
const assets = path.resolve('dist/assets')
const files = fs.readdirSync(assets)
const failures = []
let hasViewportFallback = false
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
  })
  root.walkDecls((declaration) => {
    if (/\b(?:color-mix|oklch|oklab)\(/.test(declaration.value))
      failures.push(`${file}: modern colour function without a baseline fallback`)
  })
}
if (!hasViewportFallback) failures.push('Generated mobile navigation is missing its vh fallback.')
const html = fs.readFileSync('dist/index.html', 'utf8')
if (!/polyfills-[^"\s]+\.js/.test(html))
  failures.push('The production page does not load its compatibility polyfills.')
if (failures.length) throw new Error(failures.join('\n'))
console.log(
  'Compatibility check passed: flattened CSS, safe colours, viewport fallback, and bundled polyfills.',
)
