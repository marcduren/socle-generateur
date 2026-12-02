import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, test } from 'node:test'
import { genererProjet, nomDePaquet, transformer } from '../generer.js'

const tmp = mkdtempSync(join(tmpdir(), 'socle-generateur-'))
after(() => rmSync(tmp, { recursive: true, force: true }))
const lire = (...p) => readFileSync(join(...p), 'utf8')

test('nomDePaquet', () => {
  assert.equal(nomDePaquet('Mon Appli Été'), 'mon-appli-ete')
  assert.equal(nomDePaquet('.cache'), 'cache')
  assert.equal(nomDePaquet('***'), 'mon-app')
})

test('transformer : marqueurs conditionnels', () => {
  const src = 'a\nb // @table\nc /* @sans-table */\n<!-- @table -->\n__NOM__'
  assert.equal(transformer(src, { nom: 'x', titre: 'X', table: true }), 'a\nb\n\nx')
  assert.equal(transformer(src, { nom: 'x', titre: 'X', table: false }), 'a\nc\nx')
})

test('projet sans tableaux', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'Sans Table'), table: false })
  const pkg = JSON.parse(lire(dossier, 'package.json'))
  assert.equal(pkg.name, 'sans-table')
  assert.ok(pkg.dependencies['socle-ui'])
  assert.equal(pkg.dependencies['socle-ui-table'], undefined)
  assert.ok(existsSync(join(dossier, '.gitignore')))
  assert.ok(!existsSync(join(dossier, 'src/components/TableauExemple.vue')))
  assert.doesNotMatch(lire(dossier, 'src/style.css'), /socle-ui-table|@table/)
  assert.doesNotMatch(lire(dossier, 'src/App.vue'), /Tableau|@table/)
  assert.match(lire(dossier, 'index.html'), /<title>Sans Table<\/title>/)
})

test('projet avec tableaux', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'avec-table'), table: true })
  const pkg = JSON.parse(lire(dossier, 'package.json'))
  assert.ok(pkg.dependencies['socle-ui-table'])
  assert.ok(existsSync(join(dossier, 'src/components/TableauExemple.vue')))
  assert.match(lire(dossier, 'src/style.css'), /@import "socle-ui-table\/tailwind.css";\n/)
  assert.match(lire(dossier, 'src/App.vue'), /<TableauExemple \/>\n/)
  assert.doesNotMatch(lire(dossier, 'src/App.vue'), /@table/)
})

test('refuse un dossier non vide', () => {
  assert.throws(() => genererProjet({ dossier: join(tmp, 'avec-table'), table: false }), /n'est pas vide/)
})
