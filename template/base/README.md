# __TITRE__

Application Vite + Vue 3 + Tailwind CSS v4, avec les composants [socle-ui](https://github.com/marcduren/socle-ui). <!-- @sans-table -->
Application Vite + Vue 3 + Tailwind CSS v4, avec les composants [socle-ui](https://github.com/marcduren/socle-ui) <!-- @table -->
et les tableaux [socle-ui-table](https://github.com/marcduren/socle-ui-table). <!-- @table -->

## Commandes

```sh
npm install        # dépendances
npm run dev        # serveur de développement
npm run build      # vérification des types (vue-tsc) + build de production
npm run preview    # aperçu du build
```

## Organisation

| Fichier | Rôle |
| --- | --- |
| `src/style.css` | Feuille principale : Tailwind, socle-ui, et la redéfinition des tokens `--socle-*` |
| `src/App.vue` | Page d'accueil |
| `src/components/FormulaireExemple.vue` | Exemple de formulaire (champ, liste, date, dialogue) |
| `src/components/TableauExemple.vue` | Exemple de tableau trié, filtré, avec total et export CSV | <!-- @table -->

Les exemples peuvent être supprimés sans rien changer d'autre.

## Documentation

- [socle-ui](https://github.com/marcduren/socle-ui) : composants et [guide d'intégration](https://github.com/marcduren/socle-ui/blob/master/INTEGRATION.md)
- [socle-ui-table](https://github.com/marcduren/socle-ui-table) : tableaux et fonctions `sortRows()`, `filterRows()`, `sumColumn()`, `downloadCsv()` <!-- @table -->
