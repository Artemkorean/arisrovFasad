<template>
  <div class="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <EstimateCalculator />
    </div>
  </div>
</template>

<script setup>
import EstimateCalculator from '~/components/EstimateCalculator.vue'

definePageMeta({
  layout: 'calculator'
})
</script>