
<template>
  <footer class="bg-transparent border-t backdrop-blur-md border-white border-opacity-20 pt-12 pb-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <!-- Информация -->
        <div>
          <h3 class="text-white font-semibold text-lg mb-4">Информация</h3>
          <ul class="space-y-2">
            <li><NuxtLink to="/about" class="text-gray-300 hover:text-white transition-colors">О компании</NuxtLink></li>
            <li><NuxtLink to="/services" class="text-gray-300 hover:text-white transition-colors">Услуги</NuxtLink></li>
            <li><NuxtLink to="/portfolio" class="text-gray-300 hover:text-white transition-colors">Портфолио</NuxtLink></li>
            <li><NuxtLink to="/contacts" class="text-gray-300 hover:text-white transition-colors">Контакты</NuxtLink></li>
            <li><NuxtLink to="/delivery" class="text-gray-300 hover:text-white transition-colors">Сроки выполнения работ</NuxtLink></li>
          </ul>
        </div>
        
        <!-- Потребителям -->
        <!-- <div class="md:order-3">
          <h3 class="text-white font-semibold text-lg mb-4">Потребителям</h3>
          <ul class="space-y-2">
            <li><NuxtLink to="/faq" class="text-gray-300 hover:text-white transition-colors">Частые вопросы</NuxtLink></li>
            <li><NuxtLink to="/warranty" class="text-gray-300 hover:text-white transition-colors">Гарантия</NuxtLink></li>
            <li><NuxtLink to="/delivery" class="text-gray-300 hover:text-white transition-colors">Сроки выполнения работ</NuxtLink></li>
            <li><NuxtLink to="/returns" class="text-gray-300 hover:text-white transition-colors">Отзывы клиентов</NuxtLink></li>
          </ul>
        </div> -->
        
        <!-- Услуги -->
        <div class="md:order-2">
          <h3 class="text-white font-semibold text-lg mb-4">Услуги</h3>
          <ul class="space-y-2">
            <li><NuxtLink to="/facade" class="text-gray-300 hover:text-white transition-colors">Фасадные работы</NuxtLink></li>
            <li><NuxtLink to="/roofing" class="text-gray-300 hover:text-white transition-colors">Кровельные работы</NuxtLink></li>
            <li><NuxtLink to="/insulating" class="text-gray-300 hover:text-white transition-colors">Утепление</NuxtLink></li>
            <li><NuxtLink to="/waterproofing" class="text-gray-300 hover:text-white transition-colors">Гидроизоляция</NuxtLink></li>
          </ul>
        </div>
        
        <!-- Социальные сети -->
        <div class="md:order-4">
          <h3 class="text-white font-semibold text-lg mb-4">Связаться с нами</h3>
          <div class="flex space-x-4">
            <!-- Instagram -->
            <!-- <a :href="socialLinks.instagram" target="_blank" class="text-gray-200 hover:text-pink-600 transition">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            <a :href="socialLinks.vk" target="_blank" class="text-gray-200 hover:text-blue-600 transition">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26 1.126-.668 0-.863-1.421-2.386-2.625-3.504-1.686-1.565-1.765-1.602-.313-3.486 1.801-2.339 4.157-5.336 2.073-5.336h-3.981c-.772 0-.828.435-1.103 1.083-.995 2.347-2.886 5.387-3.604 4.922-.751-.485-.407-2.406-.35-5.261.015-.754.011-1.271-1.141-1.539-.629-.145-1.241-.205-1.809-.205-2.273 0-3.841.953-2.95 1.119 1.571.293 1.42 3.692 1.054 5.16-.638 2.556-3.036-2.024-4.035-4.305-.241-.548-.315-.974-1.175-.974h-3.255c-.492 0-.787.16-.787.516 0 .602 2.96 6.72 5.786 9.77 2.756 2.975 5.48 2.708 7.376 2.708z"/>
              </svg>
            </a> -->

            <!-- Telegram -->
            <a :href="socialLinks.telegram" target="_blank" class="text-gray-200 hover:text-blue-400 transition">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.707 8.475C.275 8.64 0 9.508 0 9.508s.284.867.718 1.03l5.09 1.897 1.986 6.38a1.102 1.102 0 0 0 1.75.527l2.96-2.41a.405.405 0 0 1 .494-.013l5.34 3.87a1.1 1.1 0 0 0 1.046.135 1.1 1.1 0 0 0 .682-.803l3.91-18.795A1.102 1.102 0 0 0 22.5.075L.706 8.475z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <!-- Копирайт -->
      <div class="border-t border-white border-opacity-10 pt-8 text-center">
        <p class="text-gray-400">
          &copy; {{ new Date().getFullYear() }} Aristov Fasad. Все права защищены.
        </p>
      </div>
    </div>
  </footer>
</template>
<script setup>
// Можно добавить ссылки в переменные, если они будут использоваться в нескольких местах
const socialLinks = {
  instagram: 'https://instagram.com',
  vk: 'https://vk.com',
  telegram: 'https://telegram.org'
}
</script>