<template>
  <div class="min-h-screen relative overflow-hidden">
    <div class="relative z-10 min-h-screen">
      <main class="pt-16">
        <section class="py-20 px-4">
          <div class="max-w-7xl mx-auto">
            <!-- Заголовок -->
            <div class="text-center mb-16">
              <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
                Наши работы
              </h1>
              <p class="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto drop-shadow-xl">
                Реализованные проекты по фасадным и кровельным работам
              </p>
            </div>
            
            <!-- Галерея работ -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div 
                @click="openSlider('facade')"
                class="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl overflow-hidden border border-white border-opacity-20 hover:bg-opacity-20 transition-all cursor-pointer"
              >
                <div class="aspect-w-16 aspect-h-9">
                  <img 
                    src="/images/project3.jpg" 
                    alt="Фасадные работы"
                    class="w-full h-64 object-cover"
                  >
                </div>
                <div class="p-6">
                  <h3 class="text-xl font-semibold text-white mb-2">Фасадные работы</h3>
                  <p class="text-gray-200 mb-4">Показать все проекты по фасадным работам</p>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-300">{{ facadeProjects.length }} проектов</span>
                    <span class="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">Фасад</span>
                  </div>
                </div>
              </div>
              
              <div 
                @click="openSlider('roofing')"
                class="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl overflow-hidden border border-white border-opacity-20 hover:bg-opacity-20 transition-all cursor-pointer"
              >
                <div class="aspect-w-16 aspect-h-9">
                  <img 
                    src="/images/project2.jpg" 
                    alt="Кровельные работы"
                    class="w-full h-64 object-cover"
                  >
                </div>
                <div class="p-6">
                  <h3 class="text-xl font-semibold text-white mb-2">Кровельные работы</h3>
                  <p class="text-gray-200 mb-4">Показать все проекты по кровельным работам</p>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-300">{{ roofingProjects.length }} проектов</span>
                    <span class="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">Кровля</span>
                  </div>
                </div>
              </div>
              
              <div 
                @click="openSlider('insulation')"
                class="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl overflow-hidden border border-white border-opacity-20 hover:bg-opacity-20 transition-all cursor-pointer"
              >
                <div class="aspect-w-16 aspect-h-9">
                  <img 
                    src="/images/project4.jpg" 
                    alt="Утепление"
                    class="w-full h-64 object-cover"
                  >
                </div>
                <div class="p-6">
                  <h3 class="text-xl font-semibold text-white mb-2">Утепление</h3>
                  <p class="text-gray-200 mb-4">Показать все проекты по утеплению</p>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-300">{{ insulationProjects.length }} проектов</span>
                    <span class="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">Утепление</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    
    <!-- Модальный слайдер -->
    <Teleport to="body">
      <div 
        v-if="sliderVisible" 
        class="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center"
        @click="closeSlider"
      >
        <div 
          class="relative w-full h-full max-w-6xl max-h-full flex items-center justify-center"
          @click.stop
        >
          <!-- Кнопка закрытия -->
          <button
            @click="closeSlider"
            class="absolute top-4 right-4 z-10 text-white hover:text-gray-300 text-2xl md:text-4xl p-2 bg-black bg-opacity-50 rounded-full"
          >
            ✕
          </button>
          
          <!-- Слайдер -->
          <div class="relative w-full h-full flex items-center justify-center">
            <button
              @click="prevImage"
              class="absolute left-4 z-10 text-white hover:text-gray-300 text-2xl md:text-4xl p-2 bg-black bg-opacity-50 rounded-full hidden md:block"
            >
              &lt;
            </button>
            
            <div class="relative w-full h-full flex items-center justify-center px-8">
              <img 
                :src="currentImage.image" 
                :alt="currentImage.title"
                class="max-w-full max-h-full object-contain"
              >
              
              <!-- Информация о проекте -->
              <div class="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-4">
                <h3 class="text-lg md:text-xl font-semibold text-white mb-2">{{ currentImage.title }}</h3>
                <p class="text-gray-200 mb-2">{{ currentImage.description }}</p>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-300">{{ currentImage.date }}</span>
                  <span class="text-sm text-gray-300 bg-white  bg-opacity-20 px-3 py-1 rounded-full">{{ currentImage.type }}</span>
                </div>
              </div>
            </div>
            
            <button
              @click="nextImage"
              class="absolute right-4 z-10 text-white hover:text-gray-300 text-2xl md:text-4xl p-2 bg-black bg-opacity-50 rounded-full hidden md:block"
            >
              &gt;
            </button>
          </div>
          
          <!-- Навигация для мобильных -->
          <div class="absolute bottom-20 left-4 right-4 md:hidden flex justify-between">
            <button
              @click="prevImage"
              class="text-white hover:text-gray-300 text-xl p-2 bg-black bg-opacity-50 rounded-full"
            >
              &lt;
            </button>
            <button
              @click="nextImage"
              class="text-white hover:text-gray-300 text-xl p-2 bg-black bg-opacity-50 rounded-full"
            >
              &gt;
            </button>
          </div>
          
          <!-- Индикаторы -->
          <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            <button
              v-for="(image, index) in currentImages"
              :key="index"
              @click="goToImage(index)"
              class="w-3 h-3 rounded-full transition-all"
              :class="currentIndex === index ? 'bg-white bg-opacity-80' : 'bg-white bg-opacity-30'"
            ></button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
const sliderVisible = ref(false)
const currentCategory = ref('')
const currentIndex = ref(0)

const projects = ref([
  {
    id: 1,
    title: 'Частный дом с фасадом из сайдинга',
    description: 'Монтаж винилового сайдинга с утеплением минеральной ватой. Работа выполнена за 10 дней.',
    image: '/images/backroundHomeImg.jpg',
    date: 'Март 2026',
    type: 'Фасадные работы'
  },
  {
    id: 2,
    title: 'Кровля из металлочерепицы',
    description: 'Монтаж металлочерепицы с гидроизоляцией и утеплением чердака. Срок выполнения - 14 дней.',
    image: '/images/project2.jpg',
    date: 'Февраль 2026',
    type: 'Кровельные работы'
  },
  {
    id: 3,
    title: 'Фасад с японскими панелями',
    description: 'Установка фиброцементных панелей KMEW с системой вентилируемого фасада.',
    image: '/images/project3.jpg',
    date: 'Январь 2026',
    type: 'Фасадные работы'
  },
  {
    id: 4,
    title: 'Утепление жилого дома',
    description: 'Комплексное утепление фасадов и кровли термоизоляционными COSTUNE.',
    image: '/images/project4.jpg',
    date: 'Декабрь 2025',
    type: 'Утепление'
  },
  {
    id: 5,
    title: 'Кровля из профнастила',
    description: 'Монтаж профнастила с обустройством водосточной системы и снегозадержателей.',
    image: '/images/project5.jpg',
    date: 'Ноябрь 2025',
    type: 'Кровельные работы'
  },
  {
    id: 6,
    title: 'Фасад с жидкой каменной краской',
    description: 'Нанесение жидкой каменной краски First с подготовкой поверхности и грунтовки.',
    image: '/images/project6.jpg',
    date: 'Октябрь 2025',
    type: 'Фасадные работы'
  }
])

const facadeProjects = computed(() => projects.value.filter(p => p.type === 'Фасадные работы'))
const roofingProjects = computed(() => projects.value.filter(p => p.type === 'Кровельные работы'))
const insulationProjects = computed(() => projects.value.filter(p => p.type === 'Утепление'))

const currentImages = computed(() => {
  switch(currentCategory.value) {
    case 'facade':
      return facadeProjects.value
    case 'roofing':
      return roofingProjects.value
    case 'insulation':
      return insulationProjects.value
    default:
      return []
  }
})

const currentImage = computed(() => {
  return currentImages.value[currentIndex.value] || {}
})

const openSlider = (category) => {
  currentCategory.value = category
  currentIndex.value = 0
  sliderVisible.value = true
}

const closeSlider = () => {
  sliderVisible.value = false
}

const nextImage = () => {
  if (currentIndex.value < currentImages.value.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }
}

const prevImage = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  } else {
    currentIndex.value = currentImages.value.length - 1
  }
}

const goToImage = (index) => {
  currentIndex.value = index
}

// Закрытие по Escape
onMounted(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape' && sliderVisible.value) {
      closeSlider()
    }
  }
  window.addEventListener('keydown', handleEscape)
  
  onUnmounted(() => {
    window.removeEventListener('keydown', handleEscape)
  })
})

definePageMeta({
  layout: 'portfolio'
})
</script>