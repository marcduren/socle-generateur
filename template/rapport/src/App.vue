<script setup lang="ts">
import { computed, ref } from 'vue'
import EnteteRapport from './components/EnteteRapport.vue'
import TableauExemple from './components/TableauExemple.vue' // @table
import { moisDe } from './periode'

// Période initiale : le mois en cours, du premier au dernier jour.
const moisCourant = moisDe()
const debut = ref<string | null>(moisCourant.debut)
const fin = ref<string | null>(moisCourant.fin)

const jour = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' })
const formater = (d: string | null) => (d ? jour.format(new Date(`${d}T00:00`)) : '…')
const libellePeriode = computed(() => `Du ${formater(debut.value)} au ${formater(fin.value)}`)
</script>

<template>
  <EnteteRapport v-model:debut="debut" v-model:fin="fin" titre="__TITRE__" />

  <!-- pt-14 : hauteur de l'entête fixe (56 px). -->
  <main class="mx-auto flex max-w-5xl flex-col gap-8 px-6 pt-14 pb-10">
    <p class="mt-8 text-socle-text-muted">{{ libellePeriode }}</p>

    <section class="rounded-socle-lg bg-socle-surface p-6 shadow-sm">
      <h2 class="mb-4 text-lg font-semibold">Rapport</h2>
      <p class="text-socle-text-muted">
        Modifiez <code>src/App.vue</code> pour afficher les données de la période choisie dans l'entête.
      </p>
    </section>
    <!-- @table -->
    <section class="rounded-socle-lg bg-socle-surface p-6 shadow-sm"> <!-- @table -->
      <h2 class="mb-4 text-lg font-semibold">Tableau</h2> <!-- @table -->
      <TableauExemple /> <!-- @table -->
    </section> <!-- @table -->
  </main>
</template>
