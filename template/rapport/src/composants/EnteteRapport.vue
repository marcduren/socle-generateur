<script setup lang="ts">
import { version as versionVue } from 'vue'
import { SocleDatePicker, SoclePopover, version as versionSocleUi } from 'socle-ui'
import { moisDe as periodeDe } from '../periode' // @sans-annuel
import { anneeDe as periodeDe } from '../periode' // @annuel

/** Informations « À propos » (anciennement la page Apropos). */
const versionApplication = __APP_VERSION__

defineProps<{ titre: string }>()

/** Période du rapport, dates ISO `YYYY-MM-DD`. */
const debut = defineModel<string | null>('debut', { required: true })
const fin = defineModel<string | null>('fin', { required: true })

/** Libellés des boutons de navigation. */
const precedent = 'Mois précédent' // @sans-annuel
const suivant = 'Mois suivant' // @sans-annuel
const precedent = 'Année précédente' // @annuel
const suivant = 'Année suivante' // @annuel

/** Passe à la période (mois ou année) précédente (-1) ou suivante (+1) de la date de début. */
function changerDePeriode(decalage: number) {
  const periode = periodeDe(debut.value ?? new Date(), decalage)
  debut.value = periode.debut
  fin.value = periode.fin
}
const emits = defineEmits<{
  (e: 'actualiser'): void
}>()
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-10 flex h-(--rapport-entete-hauteur) items-center gap-4 border-b border-socle-border-subtle bg-entete-couleur px-4">
    <h1 class="truncate text-lg font-semibold lg:min-w-60">{{ titre }}</h1>

    <div class="flex items-center gap-2">
      <button type="button" class="socle-button-link hover:bg-black/5" :aria-label="precedent" :title="precedent" @click="changerDePeriode(-1)">
        <svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m10 5-5 5 5 5M15.5 5l-5 5 5 5" />
        </svg>        
      </button>
      <SocleDatePicker v-model="debut" class="w-50" aria-label="Début de la période" :max="fin ?? undefined" />
      <span class="text-socle-text-muted">au</span>
      <SocleDatePicker v-model="fin" class="w-50" aria-label="Fin de la période" :min="debut ?? undefined" />
      <button type="button" class="socle-button-link hover:bg-black/5" :aria-label="suivant" :title="suivant" @click="changerDePeriode(1)">
        <svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m10 5 5 5-5 5M4.5 5l5 5-5 5" />
        </svg>
      </button>
      <button type="button" class="socle-button-link" aria-label="Aujourd'hui" title="Aujourd'hui" @click="emits('actualiser')">
        Actualiser
      </button>
    </div>

    <SoclePopover class="w-72 p-4" placement="bottom" align="end" aria-label="À propos">
      <template #trigger="{ props }">
        <button v-bind="props" type="button" class="socle-button-link ml-auto hover:bg-black/5">À propos</button>
      </template>
      <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        <dt class="text-socle-text-muted">Application</dt>
        <dd>{{ versionApplication }}</dd>
        <dt class="text-socle-text-muted">Vue</dt>
        <dd>{{ versionVue }}</dd>
        <dt class="text-socle-text-muted">socle-ui</dt>
        <dd>{{ versionSocleUi }}</dd>
      </dl>
    </SoclePopover>
  </header>
</template>
