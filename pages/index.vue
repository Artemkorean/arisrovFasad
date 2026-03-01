<template>
  <div class="min-h-screen relative overflow-hidden">
    <!-- Фоновое изображение -->
    <div 
      class="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style="background-image: url('/images/backroundIndexImg.jpg');"
    >
      <div class="absolute inset-0 bg-black bg-opacity-40"></div>
    </div>
    
    <!-- Контент -->
    <div class="relative z-10 min-h-screen flex items-center justify-center px-4 font-satisfy">
      <div class="max-w-4xl mx-auto text-center text-white">
        <!-- Логотип -->
        <!-- <div class="mb-8">
          <div class="inline-flex items-center justify-center w-24 h-24 bg-white bg-opacity-20 rounded-full backdrop-blur-sm">
            <span class="text-3xl font-bold">AF</span>
          </div>
        </div> -->
        
        <!-- Приветствие -->
        <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight font-caveat">
          Добро пожаловать
        </h1>
        
        <p class="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed font-caveat">
          Мы создаем уют и эстетику для наших клиентов
        </p>
        
        <!-- Кнопка -->
        <NuxtLink 
          to="/home" 
          class="inline-block px-10 py-4 bg-transparent text-white border-2 border-white rounded-lg hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 font-medium text-lg font-caveat"
        >
          Ознакомиться с услугами
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'home'
})
</script>