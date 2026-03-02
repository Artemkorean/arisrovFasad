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
          </ul>
        </div>
        
        <!-- Потребителям -->
        <div class="md:order-3">  <!-- Перемещаем в третью позицию на десктопе -->
          <h3 class="text-white font-semibold text-lg mb-4">Потребителям</h3>
          <ul class="space-y-2">
            <li><NuxtLink to="/faq" class="text-gray-300 hover:text-white transition-colors">Частые вопросы</NuxtLink></li>
            <li><NuxtLink to="/warranty" class="text-gray-300 hover:text-white transition-colors">Гарантия</NuxtLink></li>
            <li><NuxtLink to="/delivery" class="text-gray-300 hover:text-white transition-colors">Сроки выполнения работ</NuxtLink></li>
            <li><NuxtLink to="/returns" class="text-gray-300 hover:text-white transition-colors">Отзывы клиентов</NuxtLink></li>
          </ul>
        </div>
        
        <!-- Услуги -->
        <div class="md:order-2">  <!-- Перемещаем во вторую позицию на десктопе -->
          <h3 class="text-white font-semibold text-lg mb-4">Услуги</h3>
          <ul class="space-y-2">
            <li><NuxtLink to="/facade" class="text-gray-300 hover:text-white transition-colors">Фасадные работы</NuxtLink></li>
            <li><NuxtLink to="/roofing" class="text-gray-300 hover:text-white transition-colors">Кровельные работы</NuxtLink></li>
            <li><NuxtLink to="/insulation" class="text-gray-300 hover:text-white transition-colors">Утепление</NuxtLink></li>
            <li><NuxtLink to="/waterproofing" class="text-gray-300 hover:text-white transition-colors">Гидроизоляция</NuxtLink></li>
          </ul>
        </div>
        
        <!-- Социальные сети -->
        <div class="md:order-4">  <!-- Перемещаем в четвертую позицию на десктопе -->
          <h3 class="text-white font-semibold text-lg mb-4">Мы в соцсетях</h3>
          <div class="flex space-x-4">
            <a href="#" class="text-white hover:text-blue-400 transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            
            <a href="#" class="text-white hover:text-blue-600 transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.3 0h-15C1.4 0 0 1.4 0 3.3v17.4C0 22.6 1.4 24 3.3 24h15c1.9 0 3.3-1.4 3.3-3.3V3.3c0-1.9-1.4-3.3-3.3-3.3zM7.5 19.5H3.3V8.8h4.2v10.7zM5.4 7.1c-1.2 0-2.1-.9-2.1-2.1s.9-2.1 2.1-2.1 2.1.9 2.1 2.1-.9 2.1-2.1 2.1zm11.1 12.4h-4.2v-5.3c0-1.2-.1-2.7-1.7-2.7-1.7 0-1.9 1.3-1.9 2.6v5.4h-4.2V8.8h4.1v1.4h.1c.6-1.1 2-2.2 4.3-2.2 4.6 0 5.4 3 5.4 6.9v6.2z"/>
              </svg>
            </a>
            
            <a href="#" class="text-white hover:text-blue-500 transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.6 0-12 5.4-12 12s5.4 12 12 12 12-5.4 12-12-5.4-12-12-12zm5.9 8.2l-1.5 7.1c-.1.6-.3.7-.8.4l-3-2.2-1.3 1.2c-.2.2-.4.4-.7.4l.2-2.9 5.2-4.6c.3-.3.1-.5-.3-.2l-5.8 4.1-2.6-1.1c-.6-.2-.6-.5.2-.9l8.3-3.6c.5-.2 1-.1 1.1.4z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <!-- Копирайт -->
      <div class="border-t border-white border-opacity-10 pt-8 text-center">
        <p class="text-gray-200">
          &copy; {{ new Date().getFullYear() }} Aristov Fasad. Все права защищены.
        </p>
      </div>
    </div>
  </footer>
</template>