import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'
import { translations } from '../locales/catalogue'

// Catch partial translations when new page text is added to the site.
const required = new Set<string>()
const sourceRoot = path.resolve('src')
for (const file of [
  'App.tsx',
  'components.tsx',
  'content.ts',
  'Preferences.tsx',
  'pages/Home.tsx',
  'pages/Pages.tsx',
]) {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(path.join(sourceRoot, file), 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  )
  function visit(node: ts.Node) {
    if (ts.isCallExpression(node) && node.expression.getText(source) === 't') {
      const english = node.arguments[0]
      if (english && ts.isStringLiteral(english)) required.add(english.text)
    }
    if (
      ts.isPropertyAssignment(node) &&
      node.name.getText(source) === 'en' &&
      ts.isStringLiteral(node.initializer)
    )
      required.add(node.initializer.text)
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(source) === 'titles' &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {
      for (const property of node.initializer.properties) {
        if (
          ts.isPropertyAssignment(property) &&
          ts.isArrayLiteralExpression(property.initializer)
        ) {
          const english = property.initializer.elements[0]
          if (english && ts.isStringLiteral(english)) required.add(english.text)
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}
required.add('{count} question')
required.add('{count} questions')
required.add('MONASTERY')
required.add('MEDITATION CENTRE')
required.add('COMMUNITY')

describe('translation coverage', () => {
  it.each(['zh', 'th', 'si', 'vi'] as const)(
    'has %s translations for every page string, title, and FAQ entry',
    (language) => {
      const missing = [...required].filter((key) => !translations[key]?.[language]?.trim())
      expect(missing).toEqual([])
    },
  )
})
