<script setup lang="ts">
import { computed, ref } from 'vue'
import { SocleInput } from 'socle-ui'
import {
  SocleCell,
  SocleRow,
  SocleTable,
  downloadCsv,
  filterRows,
  sortRows,
  sumColumn,
  type TableColumn,
  type TableSort,
} from 'socle-ui-table'

interface Commande {
  id: number
  ref: string
  client: string
  date: string
  montant: number
}

const commandes = ref<Commande[]>([
  { id: 1, ref: 'CMD-001', client: 'Dupont SARL', date: '2026-11-03', montant: 1250.5 },
  { id: 2, ref: 'CMD-002', client: 'Crèche Les Lilas', date: '2026-11-08', montant: 320 },
  { id: 3, ref: 'CMD-003', client: 'Martin & fils', date: '2026-11-15', montant: 4780 },
  { id: 4, ref: 'CMD-004', client: 'Atelier Bernard', date: '2026-11-21', montant: 98.9 },
  { id: 5, ref: 'CMD-005', client: 'Dupont SARL', date: '2026-11-26', montant: 2015 },
])

const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const jour = new Intl.DateTimeFormat('fr-FR')

const colonnes: TableColumn<Commande>[] = [
  { name: 'ref', label: 'Référence', sortable: true, width: 130 },
  { name: 'client', label: 'Client', sortable: true, width: 220 },
  { name: 'date', label: 'Date', type: 'date', sortable: true, width: 120 },
  { name: 'montant', label: 'Montant', type: 'number', sortable: true, width: 140, searchText: (c) => euros.format(c.montant) },
]

const tri = ref<TableSort | null>(null)
const recherche = ref('')

// Filtrer d'abord, puis trier.
const filtrees = computed(() => filterRows(commandes.value, colonnes, recherche.value))
const lignes = computed(() => sortRows(filtrees.value, colonnes, tri.value))
const total = computed(() => sumColumn(filtrees.value, colonnes, 'montant'))

const exporter = () => downloadCsv(lignes.value, colonnes, 'commandes.csv')
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-end gap-3">
      <SocleInput v-model="recherche" class="max-w-xs" label="Rechercher" type="search" />
      <button type="button" class="socle-button-link" @click="exporter">Exporter en CSV</button>
    </div>

    <SocleTable v-model:sort="tri" :columns="colonnes" caption="Commandes" storage-key="__NOM__:commandes" striped>
      <SocleRow v-for="c in lignes" :key="c.id">
        <SocleCell header>{{ c.ref }}</SocleCell>
        <SocleCell>{{ c.client }}</SocleCell>
        <SocleCell>{{ jour.format(new Date(c.date)) }}</SocleCell>
        <SocleCell>{{ euros.format(c.montant) }}</SocleCell>
      </SocleRow>

      <template #empty>Aucune commande ne correspond.</template>
    </SocleTable>

    <p class="text-right font-medium">Total : {{ euros.format(total) }}</p>
  </div>
</template>
