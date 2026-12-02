<script setup lang="ts">
import { ref } from 'vue'
import { SocleDatePicker, SocleDialog, SocleInput, SocleSelect, type SelectOption } from 'socle-ui'

const nom = ref('')
const pays = ref<string | null>(null)
const date = ref<string | null>(null)
const erreur = ref('')
const ouvert = ref(false)

const listePays: SelectOption<string>[] = [
  { value: 'fr', label: 'France' },
  { value: 'be', label: 'Belgique' },
  { value: 'ch', label: 'Suisse' },
  { value: 'ca', label: 'Canada' },
]

function envoyer() {
  // La validation est à la charge de l'application : les composants affichent l'erreur.
  erreur.value = nom.value ? '' : 'Le nom est obligatoire.'
  if (!erreur.value) ouvert.value = true
}
</script>

<template>
  <form class="flex max-w-md flex-col gap-4" novalidate @submit.prevent="envoyer">
    <SocleInput v-model.trim="nom" label="Nom" required :error="erreur" />
    <SocleSelect v-model="pays" label="Pays" :options="listePays" hint="Facultatif" />
    <SocleDatePicker v-model="date" label="Date de livraison" />
    <div>
      <button class="socle-button-primary">Valider</button>
    </div>
  </form>

  <SocleDialog v-model="ouvert" title="Confirmation">
    <p>Merci {{ nom }}, le formulaire est envoyé.</p>
  </SocleDialog>
</template>
