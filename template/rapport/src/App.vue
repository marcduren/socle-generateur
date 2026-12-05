<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import EnteteRapport from './composants/EnteteRapport.vue'
import TableauExemple from './composants/TableauExemple.vue' // @table
import { moisDe as periodeDe } from './periode' // @sans-annuel
import { anneeDe as periodeDe } from './periode' // @annuel

// Période initiale : le mois en cours, du premier au dernier jour. // @sans-annuel
// Période initiale : l'année en cours, du 1er janvier au 31 décembre. // @annuel
const periodeCourante = periodeDe()
const debut = ref<string | null>(periodeCourante.debut)
const fin = ref<string | null>(periodeCourante.fin)

const jour = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' })
const formater = (d: string | null) => (d ? jour.format(new Date(`${d}T00:00`)) : '…')
const libellePeriode = computed(() => `Du ${formater(debut.value)} au ${formater(fin.value)}`)

// Page affichée par le RouterView : appelle son actualiser() si elle en expose un.
const page = useTemplateRef<{ actualiser?: () => void | Promise<void> }>('page')
function actualiser() {
  page.value?.actualiser?.()
}
</script>
<template>
  <EnteteRapport v-model:debut="debut" v-model:fin="fin" titre="__TITRE__" @actualiser="actualiser" />

  <!-- --rapport-entete: 4rem -->
  <main class="mx-auto flex ml-4 flex-col gap-2 px-6 pt-(--rapport-entete-hauteur) pb-10">
    <p class="mt-4 text-socle-text-muted">{{ libellePeriode }}</p>

    <section class="rounded-socle bg-socle-surface p-6 shadow-sm">
      <h2 class="mb-4 text-lg font-semibold">Rapport</h2>
      <p class="text-socle-text-muted">
        Modifiez <code>src/App.vue</code> pour afficher les données de la période choisie dans l'entête.
      </p>
    </section>
    <!-- @table -->
    <section class="rounded-socle bg-socle-surface p-6 shadow-sm"> <!-- @table -->
      <h2 class="mb-4 text-lg font-semibold">Tableau</h2> <!-- @table -->
      <TableauExemple /> <!-- @table -->
    </section> <!-- @table -->
  </main>
</template>
