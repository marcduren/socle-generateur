<script setup lang="ts">
import FormulaireExemple from './composants/FormulaireExemple.vue'
import TableauExemple from './composants/TableauExemple.vue' // @table
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-10">
    <header>
      <h1 class="text-2xl font-semibold">__TITRE__</h1>
      <p class="mt-1 text-socle-text-muted">
        Projet Vite + Vue 3 + Tailwind CSS v4 + socle-ui. Modifiez <code>src/App.vue</code> pour commencer.
      </p>
    </header>

    <section class="rounded-socle-lg bg-socle-surface p-6 shadow-sm">
      <h2 class="mb-4 text-lg font-semibold">Formulaire</h2>
      <FormulaireExemple />
    </section>
    <!-- @table -->
    <section class="rounded-socle-lg bg-socle-surface p-6 shadow-sm"> <!-- @table -->
      <h2 class="mb-4 text-lg font-semibold">Tableau</h2> <!-- @table -->
      <TableauExemple /> <!-- @table -->
    </section> <!-- @table -->
  </main>
</template>
