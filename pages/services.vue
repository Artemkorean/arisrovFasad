<template>
  <div class="min-h-screen relative overflow-hidden">
    <!-- Фоновое изображение -->
    <!-- <div 
      class="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style="background-image: url('/images/backroundHomeImg1.jpg');background-size: cover; object-fit: cover;"
    >
      <div class="absolute inset-0 bg-black bg-opacity-40"></div>
    </div> -->
    
    <!-- Контент поверх фона -->
    <div class="relative z-10 min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-12">
          <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 font-sans">
            Наши услуги
          </h1>
          <p class="text-xl md:text-2xl text-gray-200 font-sans">Профессиональные решения для вашего дома</p>
        </div>

        <!-- Карточки услуг -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <ServiceCard
            title="Кровельные работы"
            description="Монтаж, ремонт и замена кровли любых типов с гарантией качества."
            image="/images/roofing.jpg"
            link="/services/roofing"
          />
          
          <ServiceCard
            title="Фасадные работы"
            description="Утепление, отделка и ремонт фасадов различными материалами."
            image="/images/facade.jpg"
            link="/services/facade"
          />
          
          <ServiceCard
            title="Утепление"
            description="Комплексное утепление зданий для повышения энергоэффективности."
            image="/images/insulation.jpg"
            link="/services/insulation"
          />
          
          <ServiceCard
            title="Гидроизоляция"
            description="Защита зданий от влаги и осадков современными материалами."
            image="/images/waterproofing.jpg"
            link="/services/waterproofing"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ServiceCard from '~/components/ServiceCard.vue'

definePageMeta({
  layout: 'services'
})
</script>