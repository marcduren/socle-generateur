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

  const periode = 'm // @sans-annuel\na // @annuel'
  assert.equal(transformer(periode, { nom: 'x', titre: 'X', table: false }), 'm')
  assert.equal(transformer(periode, { nom: 'x', titre: 'X', table: false, annuel: true }), 'a')
})

test('projet sans tableaux', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'Sans Table'), table: false })
  const pkg = JSON.parse(lire(dossier, 'package.json'))
  assert.equal(pkg.name, 'sans-table')
  assert.ok(pkg.dependencies['socle-ui'])
  assert.equal(pkg.dependencies['socle-ui-table'], undefined)
  assert.ok(existsSync(join(dossier, '.gitignore')))
  assert.ok(!existsSync(join(dossier, 'src/composants/TableauExemple.vue')))
  assert.doesNotMatch(lire(dossier, 'src/style.css'), /socle-ui-table|@table/)
  assert.doesNotMatch(lire(dossier, 'src/App.vue'), /Tableau|@table/)
  assert.match(lire(dossier, 'index.html'), /<title>Sans Table<\/title>/)
})

test('projet avec tableaux', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'avec-table'), table: true })
  const pkg = JSON.parse(lire(dossier, 'package.json'))
  assert.ok(pkg.dependencies['socle-ui-table'])
  assert.ok(existsSync(join(dossier, 'src/composants/TableauExemple.vue')))
  assert.match(lire(dossier, 'src/style.css'), /@import "socle-ui-table\/tailwind.css";\n/)
  assert.match(lire(dossier, 'src/App.vue'), /<TableauExemple \/>\n/)
  assert.doesNotMatch(lire(dossier, 'src/App.vue'), /@table/)
})

test('modèle rapport', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'rapport'), table: true, rapport: true })
  const app = lire(dossier, 'src/App.vue')
  assert.match(app, /<EnteteRapport v-model:debut="debut" v-model:fin="fin" titre="rapport"/)
  assert.match(app, /<TableauExemple \/>\n/)
  assert.match(app, /import \{ moisDe as periodeDe \} from '.\/periode'\n/)
  assert.doesNotMatch(app, /@table|annuel|anneeDe/)
  const entete = lire(dossier, 'src/composants/EnteteRapport.vue')
  assert.match(entete, /class="fixed inset-x-0 top-0 z-10 flex h-\(--rapport-entete-hauteur\)/)
  assert.match(entete, /const precedent = 'Mois précédent'\n/)
  assert.doesNotMatch(entete, /annuel|Année/)
  assert.ok(existsSync(join(dossier, 'src/periode.ts')))

  const sans = genererProjet({ dossier: join(tmp, 'rapport-sans-table'), table: false, rapport: true }).dossier
  assert.doesNotMatch(lire(sans, 'src/App.vue'), /Tableau|@table/)
})

test('modèle rapport annuel', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'rapport-an'), table: false, rapport: true, periode: 'annuel' })
  const app = lire(dossier, 'src/App.vue')
  assert.match(app, /import \{ anneeDe as periodeDe \} from '.\/periode'\n/)
  assert.match(app, /l'année en cours/)
  assert.doesNotMatch(app, /annuel|moisDe|mois en cours/)
  const entete = lire(dossier, 'src/composants/EnteteRapport.vue')
  assert.match(entete, /const precedent = 'Année précédente'\n/)
  assert.doesNotMatch(entete, /annuel|Mois/)
  assert.throws(() => genererProjet({ dossier: join(tmp, 'x'), table: false, rapport: true, periode: 'hebdo' }), /Période inconnue/)
})

test('projet sans rapport', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'sans-rapport'), table: false })
  assert.ok(!existsSync(join(dossier, 'src/composants/EnteteRapport.vue')))
  assert.ok(!existsSync(join(dossier, 'src/periode.ts')))
})

test('__APP_VERSION__ défini et déclaré', () => {
  const { dossier } = genererProjet({ dossier: join(tmp, 'version-app'), table: false })
  assert.match(lire(dossier, 'vite.config.ts'), /__APP_VERSION__: JSON\.stringify\(pkg\.version\)/)
  assert.match(lire(dossier, 'src/env.d.ts'), /declare const __APP_VERSION__: string/)
})

test('refuse un dossier non vide', () => {
  assert.throws(() => genererProjet({ dossier: join(tmp, 'avec-table'), table: false }), /n'est pas vide/)
})
