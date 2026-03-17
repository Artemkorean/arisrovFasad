<template>
  <div class="min-h-screen relative overflow-hidden">
    <!-- Фон -->
    <!-- <div class="absolute inset-0">
      <img 
        src="/images/insulating-bg.jpg" 
        alt="Insulating Background"
        class="w-full h-full object-cover object-center"
      >
      <div class="absolute inset-0 bg-black bg-opacity-40"></div>
    </div> -->
    
    <div class="relative z-10 min-h-screen">
      <main class="pt-16">
        <section class="py-20 px-4">
          <div class="max-w-7xl mx-auto">
            <!-- Заголовок -->
            <div class="text-center mb-16">
              <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
                Термоизоляция
              </h1>
              <p class="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto drop-shadow-xl">
                Комплексное утепление зданий для повышения энергоэффективности
              </p>
            </div>
            
            <!-- Слайдер -->
            <div class="mb-16 relative">
              <div class="overflow-hidden rounded-2xl shadow-2xl">
                <div 
                  class="flex transition-transform duration-500 ease-in-out"
                  :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
                >
                  <div 
                    v-for="(slide, index) in slides" 
                    :key="index" 
                    class="w-full flex-shrink-0"
                  >
                    <img 
                      :src="slide.image" 
                      :alt="slide.title"
                      class="w-full h-96 object-cover"
                    >
                  </div>
                </div>
              </div>
              
              <!-- Навигация -->
              <button 
                @click="prevSlide"
                class="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 
                @click="nextSlide"
                class="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              <!-- Индикаторы -->
              <div class="flex justify-center mt-6 space-x-2">
                <button
                  v-for="(slide, index) in slides"
                  :key="index"
                  @click="goToSlide(index)"
                  class="w-3 h-3 rounded-full transition-all"
                  :class="currentIndex === index ? 'bg-white bg-opacity-80' : 'bg-white bg-opacity-30'"
                ></button>
              </div>
            </div>
            
            <!-- Описание работ -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 class="text-3xl font-bold text-white mb-6">Наши услуги</h2>
                
                <div class="space-y-6">
                  <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20">
                    <h3 class="text-xl font-semibold text-white mb-3">Термоизоляционные панели COSTUNE</h3>
                    <p class="text-gray-200">
                      Современное решение для утепления фасадов. 
                      Комбинированные панели с отличными теплоизоляционными свойствами.
                    </p>
                  </div>
                  
                  <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20">
                    <h3 class="text-xl font-semibold text-white mb-3">Утепление фасадов минватой</h3>
                    <p class="text-gray-200">
                      Эффективное утепление минеральной ватой с последующей отделкой. 
                      Отличная тепло- и звукоизоляция.
                    </p>
                  </div>
                  
                  <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20">
                    <h3 class="text-xl font-semibold text-white mb-3">Комплексное утепление</h3>
                    <p class="text-gray-200">
                      Полный комплекс работ по утеплению стен, кровли и фундамента. 
                      Индивидуальный подход к каждому объекту.
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 class="text-3xl font-bold text-white mb-6">Преимущества</h2>
                
                <div class="space-y-4">
                  <div class="flex items-start space-x-3">
                    <div class="bg-green-500 rounded-full p-2 mt-1">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Энергоэффективность</h3>
                      <p class="text-gray-200">Снижение затрат на отопление до 40%</p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="bg-green-500 rounded-full p-2 mt-1">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Долговечность</h3>
                      <p class="text-gray-200">Срок службы утепления до 25 лет</p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="bg-green-500 rounded-full p-2 mt-1">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Экологичность</h3>
                      <p class="text-gray-200">Используем безопасные и экологичные материалы</p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="bg-green-500 rounded-full p-2 mt-1">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Комфорт</h3>
                      <p class="text-gray-200">Постоянная температура и комфорт в доме круглый год</p>
                    </div>
                  </div>
                </div>
                
                <!-- Кнопка заказа -->
                <div class="mt-8 text-center">
                  <NuxtLink 
                    to="/calculator" 
                    class="inline-block px-8 py-4 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-all font-medium text-lg border border-white border-opacity-30 backdrop-blur-sm"
                  >
                    Рассчитать стоимость
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
const currentIndex = ref(0)
const slides = ref([
  {
    image: '/images/insulation2.jpg',
    title: 'Утепление фасада'
  },
  {
    image: '/images/insulation3.jpg',
    title: 'Минеральная вата'
  },
  {
    image: '/images/insulation1.jpg',
    title: 'Термоизоляционные панели'
  },
  {
    image: '/images/insulation5.jpg',
    title: 'Комплексное утепление'
  }
])

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.value.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.value.length) % slides.value.length
}

const goToSlide = (index) => {
  currentIndex.value = index
}

// Автоматическая прокрутка
let slideInterval = null

onMounted(() => {
  slideInterval = setInterval(() => {
    nextSlide()
  }, 5000)
})

onUnmounted(() => {
  if (slideInterval) {
    clearInterval(slideInterval)
  }
})

definePageMeta({
  layout: 'insulation'
})
</script>