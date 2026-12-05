import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { versions } from './versions.js'

const racineModeles = join(dirname(fileURLToPath(import.meta.url)), 'template')

/**
 * Marqueur de ligne conditionnelle, en fin de ligne, dans la syntaxe de commentaire du fichier :
 * `// @table`, `/* @table *\/`, `<!-- @table -->` (ligne gardée seulement avec les tableaux)
 * ou `@sans-table` (ligne gardée seulement sans eux). De même `@annuel` / `@sans-annuel`
 * pour la période du modèle rapport.
 */
const marqueur = /\s*(?:\/\/|\/\*|<!--)\s*@(sans-)?(table|annuel)\s*(?:\*\/|-->)?\s*$/

/** Fichiers que npm renomme ou retire à la publication : on les stocke préfixés de `_`. */
const renommages = { _gitignore: '.gitignore' }

/**
 * Transforme un nom de dossier en nom de paquet npm valide.
 * @param {string} nom
 */
export function nomDePaquet(nom) {
  return (
    nom
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/\s+/g, '-')
      .replace(/^[._]+/, '')
      .replace(/[^a-z0-9\-._~]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'mon-app'
  )
}

/**
 * Applique les marqueurs conditionnels et les remplacements à un fichier texte.
 * @param {string} texte
 * @param {{ nom: string, titre: string, table: boolean, annuel?: boolean }} options
 */
export function transformer(texte, options) {
  const { nom, titre } = options
  const lignes = []
  for (const ligne of texte.split('\n')) {
    const m = ligne.match(marqueur)
    if (!m) {
      lignes.push(ligne)
    } else if (!m[1] === Boolean(options[m[2]])) {
      lignes.push(ligne.slice(0, m.index))
    }
  }
  return lignes.join('\n').replaceAll('__NOM__', nom).replaceAll('__TITRE__', titre)
}

/** Le dossier peut-il accueillir le projet (absent, ou vide à part `.git`) ? */
export function dossierUtilisable(dossier) {
  if (!existsSync(dossier)) return true
  if (!statSync(dossier).isDirectory()) return false
  return readdirSync(dossier).every((f) => f === '.git')
}

function copier(source, cible, options) {
  mkdirSync(cible, { recursive: true })
  for (const entree of readdirSync(source, { withFileTypes: true })) {
    const de = join(source, entree.name)
    const vers = join(cible, renommages[entree.name] ?? entree.name)
    if (entree.isDirectory()) {
      copier(de, vers, options)
    } else if (/\.(svg|png|ico|jpe?g|webp|woff2?)$/i.test(entree.name)) {
      writeFileSync(vers, readFileSync(de))
    } else {
      writeFileSync(vers, transformer(readFileSync(de, 'utf8'), options))
    }
  }
}

/** Contenu du package.json du projet généré. */
export function packageJson({ nom, table }) {
  const dependances = { 'socle-ui': versions['socle-ui'] }
  if (table) dependances['socle-ui-table'] = versions['socle-ui-table']
  dependances.vue = versions.vue
  return {
    name: nom,
    private: true,
    version: '0.0.0',
    type: 'module',
    scripts: {
      dev: 'vite',
      build: 'vue-tsc --noEmit && vite build',
      preview: 'vite preview',
      typecheck: 'vue-tsc --noEmit',
    },
    dependencies: dependances,
    devDependencies: Object.fromEntries(
      ['@tailwindcss/vite', '@vitejs/plugin-vue', 'tailwindcss', 'typescript', 'vite', 'vue-tsc'].map((p) => [p, versions[p]]),
    ),
  }
}

/**
 * Crée le projet dans `dossier`.
 * @param {{ dossier: string, table: boolean, rapport?: boolean, periode?: 'mensuel' | 'annuel' }} options
 * @returns {{ dossier: string, nom: string }}
 */
export function genererProjet({ dossier, table, rapport = false, periode = 'mensuel' }) {
  if (!['mensuel', 'annuel'].includes(periode)) {
    throw new Error(`Période inconnue : « ${periode} » (mensuel ou annuel).`)
  }
  const cible = resolve(dossier)
  if (!dossierUtilisable(cible)) {
    throw new Error(`Le dossier ${cible} existe déjà et n'est pas vide.`)
  }
  const titre = basename(cible)
  const options = { nom: nomDePaquet(titre), titre, table, annuel: periode === 'annuel' }

  copier(join(racineModeles, 'base'), cible, options)
  if (table) copier(join(racineModeles, 'table'), cible, options)
  // Le modèle rapport remplace App.vue : entête fixe avec la période (mois ou année en cours).
  if (rapport) copier(join(racineModeles, 'rapport'), cible, options)
  writeFileSync(join(cible, 'package.json'), JSON.stringify(packageJson(options), null, 2) + '\n')

  return { dossier: cible, nom: options.nom }
}
