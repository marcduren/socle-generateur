#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { stdin, stdout } from 'node:process'
import { createInterface } from 'node:readline/promises'
import { parseArgs, styleText } from 'node:util'
import { dossierUtilisable, genererProjet } from './generer.js'

const aide = `Utilisation : socle-generateur [dossier] [options]

Crée un projet Vite + Vue 3 + Tailwind CSS v4 + socle-ui.

Options :
  --rapport / --no-rapport    Modèle rapport : entête fixe avec la période (début et fin du mois ou de l'année)
  --periode <mensuel|annuel>  Période du modèle rapport : mois en cours (défaut) ou année en cours
  --table / --no-table        Ajoute (ou non) les tableaux socle-ui-table
  --install / --no-install    Installe (ou non) les dépendances
  --git / --no-git            Initialise (ou non) un dépôt Git
  -y, --yes                   Sans question : réponses par défaut (dossier mon-app, sans rapport, mensuel, sans tableaux, installation, Git)
  -h, --help                  Affiche cette aide
  -v, --version               Affiche la version

Sans option, les questions sont posées dans le terminal.`

const { values, positionals } = parseArgs({
  allowPositionals: true,
  allowNegative: true,
  options: {
    table: { type: 'boolean' },
    rapport: { type: 'boolean' },
    periode: { type: 'string' },
    install: { type: 'boolean' },
    git: { type: 'boolean' },
    yes: { type: 'boolean', short: 'y' },
    help: { type: 'boolean', short: 'h' },
    version: { type: 'boolean', short: 'v' },
  },
})

if (values.help) {
  console.log(aide)
  process.exit(0)
}
if (values.version) {
  console.log(JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version)
  process.exit(0)
}

/** Gestionnaire de paquets qui a lancé la commande (npx, pnpm dlx…), npm par défaut. */
const gestionnaire = (process.env.npm_config_user_agent ?? '').split('/')[0] || 'npm'
const gras = (t) => styleText('bold', t)
const interactif = stdin.isTTY && !values.yes

let rl
async function demander(question, defaut) {
  rl ??= createInterface({ input: stdin, output: stdout })
  const reponse = (await rl.question(`${question} ${styleText('dim', `(${defaut})`)} `)).trim()
  return reponse || defaut
}
async function confirmer(question, defaut) {
  const reponse = await demander(question, defaut ? 'O/n' : 'o/N')
  if (reponse === 'O/n' || reponse === 'o/N') return defaut
  return /^(o|oui|y|yes)$/i.test(reponse)
}

let dossier = positionals[0]
while (!dossier || !dossierUtilisable(dossier)) {
  if (dossier) console.error(styleText('red', `Le dossier « ${dossier} » existe déjà et n'est pas vide.`))
  if (!interactif) process.exit(1)
  dossier = await demander('Nom du projet :', 'mon-app')
}

// --periode seul implique le modèle rapport.
const rapport = values.rapport ?? (values.periode ? true : interactif ? await confirmer('Utiliser le modèle rapport (entête avec la période) ?', false) : false)
const periodes = { m: 'mensuel', mensuel: 'mensuel', mois: 'mensuel', a: 'annuel', annuel: 'annuel', annee: 'annuel', année: 'annuel' }
let periode = values.periode ? periodes[values.periode.toLowerCase()] : 'mensuel'
if (!periode) {
  console.error(styleText('red', `Période inconnue : « ${values.periode} » (mensuel ou annuel).`))
  process.exit(1)
}
while (rapport && interactif && !values.periode) {
  periode = periodes[(await demander('Rapport mensuel ou annuel (m/a) ?', 'm')).toLowerCase()]
  if (periode) break
  console.error(styleText('red', 'Répondez m (mensuel) ou a (annuel).'))
}
const table = values.table ?? (interactif ? await confirmer('Ajouter les tableaux (socle-ui-table) ?', false) : false)
const installer = values.install ?? (interactif ? await confirmer(`Installer les dépendances (${gestionnaire} install) ?`, true) : true)
const git = values.git ?? (interactif ? await confirmer('Initialiser un dépôt Git ?', true) : true)
rl?.close()

const { dossier: cible } = genererProjet({ dossier, table, rapport, periode })
const extras = [rapport && `modèle rapport ${periode}`, table && 'socle-ui-table'].filter(Boolean)
console.log(`\nProjet créé dans ${gras(cible)}${extras.length ? `, avec ${extras.join(' et ')}` : ''}.`)

function lancer(commande, args) {
  const r = spawnSync(commande, args, { cwd: cible, stdio: 'inherit', shell: process.platform === 'win32' })
  return r.status === 0
}

if (git) {
  const ok = lancer('git', ['init', '--quiet']) && lancer('git', ['add', '-A'])
  if (!ok) console.warn(styleText('yellow', 'Git n’a pas pu être initialisé : à faire à la main.'))
}

let installe = false
if (installer) {
  console.log(`\nInstallation des dépendances (${gestionnaire} install)…\n`)
  installe = lancer(gestionnaire, ['install'])
  if (!installe) console.warn(styleText('yellow', `\nL’installation a échoué : relancez « ${gestionnaire} install » dans le dossier.`))
}

const chemin = relative(process.cwd(), cible) || '.'
const run = gestionnaire === 'npm' ? 'npm run' : gestionnaire
console.log(`\nPour démarrer :\n`)
if (chemin !== '.') console.log(`  cd ${chemin.includes(' ') ? `"${chemin}"` : chemin}`)
if (!installe) console.log(`  ${gestionnaire} install`)
console.log(`  ${run} dev\n`)
