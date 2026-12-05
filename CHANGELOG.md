# Changelog

## 0.3.2 — 2026-12-05

- `vite.config.ts` du modèle : `package.json` est importé avec l'attribut `with { type: 'json' }` (import par défaut, `pkg.version`) ; Vite n'avertit plus que la configuration est incompatible avec `configLoader: 'native'`.

## 0.3.1 — 2026-12-05

- Projets générés avec socle-ui 0.12 (le modèle rapport utilise son export `version`).
- Correction : `__APP_VERSION__` est défini dans `vite.config.ts` (version de `package.json`) et déclaré dans `src/env.d.ts` ; un projet `--rapport` ne passait pas `npm run build`.

## 0.3.0 — 2026-12-05

- Option `--periode mensuel|annuel` (question posée après celle du modèle rapport) : rapport sur le mois en cours (par défaut) ou sur l'année en cours ; les boutons de l'entête passent alors à l'année précédente / suivante. `src/periode.ts` exporte `anneeDe()` en plus de `moisDe()`.
- Marqueurs conditionnels `@annuel` / `@sans-annuel` dans les modèles.
- Correction : l'exemple de tableau est généré dans `src/composants/` (et non plus `src/components/`), comme l'attend `App.vue`.

## 0.2.1 — 2026-12-03

- Modèle `--rapport` : hauteur et couleur de l'entête réglables dans `src/style.css` (`--rapport-entete-hauteur`, 4rem par défaut ; `--color-entete-couleur`), boutons mois précédent / suivant en icônes, contenu en largeur `container`.
- Taille de police des tableaux réglable via `--socle-table-font-size`.
- Boutons secondaires en style `socle-button-link`.

## 0.2.0 — 2026-12-03

- Option `--rapport` : modèle avec entête fixe (56 px), période du premier au dernier jour du mois en cours dans deux `SocleDatePicker`, boutons mois précédent / suivant. Question posée avant celle des tableaux.
- Projets générés avec socle-ui 0.11.

## 0.1.0 — 2026-12-02

- Première version : projet Vite + Vue 3 + Tailwind CSS v4 + socle-ui 0.10, option `--table` pour socle-ui-table 0.3, installation des dépendances et initialisation Git facultatives.
