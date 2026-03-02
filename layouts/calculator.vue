<template>
  <div class="relative min-h-screen">
    <!-- Фон для всей страницы -->
    <div class="absolute inset-0" v-if="imageLoaded">
      <img 
        :src="currentBackground" 
        alt="Background calculator"
        class="w-full h-full object-cover object-center"
      >
      <div class="absolute inset-0 bg-black bg-opacity-20"></div>
    </div>
    
    <Header class=" relative z-10" />
    <main class="pt-16 relative z-10">
      <slot />
    </main>
    <Footer class="relative z-10" />
  </div>
</template>

<script setup>
import Header from '~/components/Header.vue'
import Footer from '~/components/Footer.vue'
import { useBackgroundLoader } from '~/composables/useBackgroundLoader'

const { imageLoaded, currentBackground, setBackgroundImage } = useBackgroundLoader('/images/default-bg.jpg')

// Обновляем фон при изменении маршрута
watch(() => useRoute().path, (newPath) => {
  setBackgroundImage(newPath)
}, { immediate: true })

// Загрузка при монтировании
onMounted(() => {
  setBackgroundImage(useRoute().path)
})
</script>