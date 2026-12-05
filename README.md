# socle-generateur

Crée un nouveau projet **Vite + Vue 3 + Tailwind CSS v4 + [socle-ui](https://github.com/marcduren/socle-ui)**, déjà configuré, avec en option les tableaux [socle-ui-table](https://github.com/marcduren/socle-ui-table).

```sh
npx socle-generateur mon-app
```

Sans argument, le générateur pose ses questions dans le terminal : nom du projet, modèle rapport (et sa période, mensuelle ou annuelle), tableaux, installation des dépendances, dépôt Git.

## Options

| Option | Effet |
| --- | --- |
| `[dossier]` | Dossier du projet, créé s'il n'existe pas. Il doit être vide (un `.git` seul est accepté). Le nom du paquet en est dérivé. |
| `--rapport` / `--no-rapport` | Modèle rapport : entête fixe (hauteur `--rapport-entete-hauteur`, 4rem par défaut, dans `src/style.css`) avec la période du rapport, deux `SocleDatePicker` initialisés au premier et au dernier jour du mois (ou de l'année) en cours, et de part et d'autre des boutons pour passer au mois (ou à l'année) précédent ou suivant. |
| `--periode mensuel` / `--periode annuel` | Période du modèle rapport : mois en cours (par défaut) ou année en cours, du 1er janvier au 31 décembre. Implique `--rapport`. Accepte aussi `m` / `a`. |
| `--table` / `--no-table` | Ajoute (ou non) socle-ui-table : dépendance, import CSS et exemple de tableau. |
| `--install` / `--no-install` | Lance (ou non) l'installation des dépendances, avec le gestionnaire qui a lancé la commande (npm, pnpm, yarn…). |
| `--git` / `--no-git` | Initialise (ou non) un dépôt Git, fichiers ajoutés à l'index. |
| `-y`, `--yes` | Aucune question : les options absentes prennent leur valeur par défaut (`mon-app`, sans rapport, mensuel, sans tableaux, installation, Git). |
| `-h`, `--help` | Aide. |
| `-v`, `--version` | Version du générateur. |

```sh
npx socle-generateur mon-app --table          # avec les tableaux
npx socle-generateur mon-app --rapport        # modèle rapport (entête avec période)
npx socle-generateur mon-app --periode annuel # modèle rapport annuel
npx socle-generateur mon-app -y --no-install  # sans question, sans installation
```

## Projet généré

```
mon-app/
├── index.html
├── package.json            socle-ui (+ socle-ui-table), vue, vite, tailwindcss, vue-tsc
├── vite.config.ts          plugins vue() et tailwindcss(), resolve.dedupe: ['vue']
├── tsconfig.json           moduleResolution Bundler, strict, noUncheckedIndexedAccess
├── public/favicon.svg
└── src/
    ├── main.ts
    ├── style.css           @import "tailwindcss" puis "socle-ui/tailwind.css" (+ "socle-ui-table/tailwind.css")
    ├── App.vue             (avec --rapport : entête fixe + contenu du rapport)
    ├── periode.ts          (avec --rapport) premier et dernier jour d'un mois ou d'une année
    └── composants/
        ├── FormulaireExemple.vue
        ├── EnteteRapport.vue    (avec --rapport)
        └── TableauExemple.vue   (avec --table)
```

La configuration suit les guides d'intégration de [socle-ui](https://github.com/marcduren/socle-ui/blob/master/INTEGRATION.md) et de [socle-ui-table](https://github.com/marcduren/socle-ui-table/blob/master/INTEGRATION.md). Le projet passe `npm run build` (vérification des types comprise) dès sa création.

## Développement

```
index.js        CLI : arguments, questions, git, installation
generer.js      génération : copie des modèles, package.json
versions.js     versions écrites dans le package.json généré
template/base   fichiers de tout projet
template/table  fichiers ajoutés avec --table
template/rapport fichiers ajoutés avec --rapport (copiés en dernier : remplace App.vue)
```

Dans les modèles :

- `__TITRE__` est remplacé par le nom du dossier, `__NOM__` par le nom du paquet ;
- une ligne terminée par `// @table`, `/* @table */` ou `<!-- @table -->` n'est gardée qu'avec les tableaux, marqueur retiré ; `@sans-table` fait l'inverse ;
- `_gitignore` devient `.gitignore` (npm retire les `.gitignore` des paquets publiés).

À chaque nouvelle version de socle-ui ou de socle-ui-table, mettez à jour `versions.js`.

```sh
npm test                                     # tests (node --test)
node index.js /tmp/essai --table -y          # essai local
```

Nécessite Node.js ≥ 20.16.

## Licence

MIT
