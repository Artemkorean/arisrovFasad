<template>
  <NuxtLink 
    :to="link"
    class="block group"
  >
    <div class="bg-opacity-10 backdrop-blur-lg rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full">
      <!-- Изображение услуги -->
      <div class="aspect-video overflow-hidden">
        <img 
          :src="image" 
          :alt="title"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        >
      </div>
      
      <!-- Название услуги -->
      <div class="p-6">
        <h3 class="text-xl font-semibold text-gray-200 mb-2 group-hover:text-blue-600 transition-colors ">
          {{ title }}
        </h3>
        <p class="text-gray-200 ">{{ description }}</p>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  link: {
    type: String,
    default: '#'
  }
})
</script>