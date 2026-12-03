<script setup lang="ts">
import { SocleDatePicker } from 'socle-ui'
import { moisDe } from '../periode'

defineProps<{ titre: string }>()

/** Période du rapport, dates ISO `YYYY-MM-DD`. */
const debut = defineModel<string | null>('debut', { required: true })
const fin = defineModel<string | null>('fin', { required: true })

/** Passe au mois précédent (-1) ou suivant (+1) de la date de début. */
function changerDeMois(decalage: number) {
  const mois = moisDe(debut.value ?? new Date(), decalage)
  debut.value = mois.debut
  fin.value = mois.fin
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-10 flex h-(--rapport-entete-hauteur) items-center gap-4 border-b border-socle-border-subtle bg-entete-couleur px-4">
    <h1 class="truncate text-lg font-semibold lg:min-w-60">{{ titre }}</h1>

    <div class="flex items-center gap-2">
      <button type="button" class="socle-button-link hover:bg-black/5" aria-label="Mois précédent" title="Mois précédent" @click="changerDeMois(-1)">
        <svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m10 5-5 5 5 5M15.5 5l-5 5 5 5" />
        </svg>        
      </button>
      <SocleDatePicker v-model="debut" class="w-50" aria-label="Début de la période" :max="fin ?? undefined" />
      <span class="text-socle-text-muted">au</span>
      <SocleDatePicker v-model="fin" class="w-50" aria-label="Fin de la période" :min="debut ?? undefined" />
      <button type="button" class="socle-button-link hover:bg-black/5" aria-label="Mois suivant" title="Mois suivant" @click="changerDeMois(1)">
        <svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m10 5 5 5-5 5M4.5 5l5 5-5 5" />
        </svg>
      </button>
    </div>
  </header>
</template>
