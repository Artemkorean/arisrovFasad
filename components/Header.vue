<template>
  <header class="fixed backdrop-blur-lg top-0 left-0 right-0 z-50 w-full py-4 bg-transparent">
    <div class="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center">
        <!-- Логотип -->
        <NuxtLink to="/home" class="text-2xl font-bold text-white">
          Aristov Fasad
        </NuxtLink>
        
        <!-- Навигация -->
        <nav class="hidden md:block">
          <ul class="flex space-x-8">
            <li>
              <NuxtLink 
                to="/home" 
                class="text-white hover:text-gray-200 transition-colors font-medium"
                :class="{
                  'text-blue-400 font-bold': route.path === '/home'
                }"
              >
                Главная
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/about" 
                class="text-white hover:text-gray-200 transition-colors font-medium"
                :class="{
                  'text-blue-400 font-bold': route.path === '/about'
                }"
              >
                О нас
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/services" 
                class="text-white hover:text-gray-200 transition-colors font-medium"
                :class="{
                  'text-blue-400 font-bold': route.path.startsWith('/services')
                }"
              >
                Услуги
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/calculator" 
                class="text-white hover:text-gray-200 transition-colors font-medium"
                :class="{
                  'text-blue-400 font-bold': route.path === '/calculator'
                }"
              >
                Калькулятор
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/portfolio" 
                class="text-white hover:text-gray-200 transition-colors font-medium"
                :class="{
                  'text-blue-400 font-bold': route.path === '/portfolio'
                }"
              >
                Портфолио
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/contacts" 
                class="text-white hover:text-gray-200 transition-colors font-medium"
                :class="{
                  'text-blue-400 font-bold': route.path === '/contacts'
                }"
              >
                Контакты
              </NuxtLink>
            </li>
          </ul>
        </nav>
        
        <!-- Мобильное меню -->
        <div class="md:hidden">
          <button 
            @click="toggleMobileMenu"
            class="text-white focus:outline-none z-60"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              class="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                v-if="!mobileMenuOpen"
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M4 6h16M4 12h16M4 18h16" 
              />
              <path 
                v-else
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <!-- Мобильное меню -->
    <Teleport to="body">
      <div 
        v-if="mobileMenuOpen" 
        class="fixed inset-0 z-50"
        @click="closeMobileMenu"
      >
        <!-- Фон оверлей -->
        <div class="absolute inset-0 bg-black bg-opacity-50"></div>
        
        <!-- Само меню -->
        <div 
          class="absolute top-0 right-0 h-full w-1/2 max-w-sm bg-opacity-90 backdrop-blur-lg z-60"
          @click.stop
        >
          <div class="h-full flex flex-col pt-16">
            <ul class="py-4 space-y-2 flex-grow">
              <li>
                <NuxtLink 
                  to="/home" 
                  class="block px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
                  @click="closeMobileMenu"
                >
                  Главная
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/about" 
                  class="block px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
                  @click="closeMobileMenu"
                >
                  О нас
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/services" 
                  class="block px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
                  @click="closeMobileMenu"
                >
                  Услуги
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/calculator" 
                  class="block px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
                  @click="closeMobileMenu"
                >
                  Калькулятор
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/portfolio" 
                  class="block px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
                  @click="closeMobileMenu"
                >
                  Портфолио
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/contacts" 
                  class="block px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
                  @click="closeMobileMenu"
                >
                  Контакты
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Teleport>
  </header>
</template>

<script setup>
const route = useRoute()
const mobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

// Закрываем меню при изменении маршрута
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})

// Закрытие по Escape
onMounted(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape' && mobileMenuOpen.value) {
      closeMobileMenu()
    }
  }
  window.addEventListener('keydown', handleEscape)
  
  onUnmounted(() => {
    window.removeEventListener('keydown', handleEscape)
  })
})
</script>