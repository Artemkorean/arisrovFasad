<template>
  <div class="min-h-screen relative overflow-hidden">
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
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto ">
          <ServiceCard
            title="Кровельные работы"
            description="Монтаж, ремонт и замена кровли любых типов с гарантией качества."
            image="/images/roofingService.png"
            link="/roofing"
          />
          
          <ServiceCard
            title="Фасадные работы"
            description="Утепление, отделка и ремонт фасадов различными материалами."
            image="/images/facadeService.jpg"
            link="/facade"
          />
          
          <ServiceCard
            title="Утепление"
            description="Комплексное утепление зданий для повышения энергоэффективности."
            image="/images/insulationService.jpg"
            link="/insulation"
          />
          
          <ServiceCard
            title="Пароизоляция"
            description="Защита утеплителя от влаги и осадков современными материалами."
            image="/images/waterproofingService.jpg"
            link="/waterproofing"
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