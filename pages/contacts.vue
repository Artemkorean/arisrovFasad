<template>
  <div class="min-h-screen relative overflow-hidden">
    <div class="relative z-10 min-h-screen">
      <main class="pt-16">
        <section class="py-20 px-4">
          <div class="max-w-4xl mx-auto">
            <div class="text-center mb-12">
              <h1 class="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-2xl">
                Контакты
              </h1>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <!-- Контактная информация -->
              <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-20">
                <h2 class="text-2xl font-bold text-white mb-6">Свяжитесь с нами</h2>
                
                <div class="space-y-6">
                  <!-- Телефон -->
                  <div class="flex items-center space-x-4">
                    <div class=" rounded-full p-3">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Телефон</h3>
                      <a 
                        href="tel:+79884198268" 
                        class="text-xl text-gray-200 hover:text-white transition-colors font-medium"
                      >
                        +7 (988) 419-82-68
                      </a>
                    </div>
                  </div>
                  
                  <!-- Email -->
                  <div class="flex items-center space-x-4">
                    <div class=" rounded-full p-3">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Email</h3>
                      <a 
                        href="mailto:info@aristovfasad.ru" 
                        class="text-gray-200 hover:text-white transition-colors"
                      >
                        info@aristovfasad.ru
                      </a>
                    </div>
                  </div>
                  
                  <!-- Адрес -->
                  <div class="flex items-center space-x-4">
                    <div class="rounded-full p-3">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Адрес</h3>
                      <p class="text-gray-200">
                        г. Москва, ул. Примерная, д. 123<br>
                        (адрес можно изменить на ваш)
                      </p>
                    </div>
                  </div>
                  
                  <!-- Режим работы -->
                  <div class="flex items-center space-x-4">
                    <div class=" rounded-full p-3">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-medium text-white">Режим работы</h3>
                      <p class="text-gray-200">
                        Пн-Пт: 9:00 - 18:00<br>
                        Сб-Вс: по предварительной записи
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Социальные сети -->
              <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-20">
                <h2 class="text-2xl font-bold text-white mb-6">Мы в соцсетях</h2>
                
                <div class="space-y-6">
                  <!-- Instagram -->
                  <a 
                    href="https://instagram.com/aristovfasad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    class="flex items-center space-x-4 p-4 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all"
                  >
                    <div class="bg-gradient-to-br from-pink-500 to-purple-600 rounded-full p-3">
                      <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-medium text-white">Instagram</h3>
                      <p class="text-gray-300">@aristovfasad</p>
                    </div>
                  </a>
                  
                  <!-- VK -->
                  <a 
                    href="https://vk.com/aristovfasad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    class="flex items-center space-x-4 p-4 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all"
                  >
                    <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full p-3">
                      <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26 1.126-.668 0-.863-1.421-2.386-2.625-3.504-1.686-1.565-1.765-1.602-.313-3.486 1.801-2.339 4.157-5.336 2.073-5.336h-3.981c-.772 0-.828.435-1.103 1.083-.995 2.347-2.886 5.387-3.604 4.922-.751-.485-.407-2.406-.35-5.261.015-.754.011-1.271-1.141-1.539-.629-.145-1.241-.205-1.809-.205-2.273 0-3.841.953-2.95 1.119 1.571.293 1.42 3.692 1.054 5.16-.638 2.556-3.036-2.024-4.035-4.305-.241-.548-.315-.974-1.175-.974h-3.255c-.492 0-.787.16-.787.516 0 .602 2.96 6.72 5.786 9.77 2.756 2.975 5.48 2.708 7.376 2.708z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-medium text-white">VK</h3>
                      <p class="text-gray-300">@aristovfasad</p>
                    </div>
                  </a>
                  
                  <!-- Telegram -->
                  <a 
                    href="https://t.me/aristovfasad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    class="flex items-center space-x-4 p-4 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all"
                  >
                    <div class="bg-gradient-to-br from-blue-400 to-blue-500 rounded-full p-3">
                      <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M.707 8.475C.275 8.64 0 9.508 0 9.508s.284.867.718 1.03l5.09 1.897 1.986 6.38a1.102 1.102 0 0 0 1.75.527l2.96-2.41a.405.405 0 0 1 .494-.013l5.34 3.87a1.1 1.1 0 0 0 1.046.135 1.1 1.1 0 0 0 .682-.803l3.91-18.795A1.102 1.102 0 0 0 22.5.075L.706 8.475z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-medium text-white">Telegram</h3>
                      <p class="text-gray-300">@aristovfasad</p>
                    </div>
                  </a>
                </div>
                
                <!-- Кнопка обратной связи -->
                <!-- <div class="mt-8 text-center">
                  <a 
                    href="tel:+79884198268" 
                    class="inline-block px-8 py-4 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-all font-medium text-lg border border-white border-opacity-30 backdrop-blur-sm"
                  >
                    Позвонить нам
                  </a>
                </div> -->
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'contacts'
})
</script>