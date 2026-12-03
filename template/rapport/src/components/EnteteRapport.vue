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
    class="fixed inset-x-0 top-0 z-10 flex h-14 items-center gap-4 border-b border-socle-border-subtle bg-socle-surface px-4 shadow-sm"
  >
    <h1 class="truncate text-lg font-semibold">{{ titre }}</h1>

    <div class="ml-auto flex items-center gap-2">
      <button type="button" class="socle-button" aria-label="Mois précédent" title="Mois précédent" @click="changerDeMois(-1)">‹</button>
      <SocleDatePicker v-model="debut" class="w-44" aria-label="Début de la période" :max="fin ?? undefined" />
      <span class="text-socle-text-muted">au</span>
      <SocleDatePicker v-model="fin" class="w-44" aria-label="Fin de la période" :min="debut ?? undefined" />
      <button type="button" class="socle-button" aria-label="Mois suivant" title="Mois suivant" @click="changerDeMois(1)">›</button>
    </div>
  </header>
</template>
