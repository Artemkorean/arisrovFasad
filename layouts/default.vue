<template>
  <div>
    <header class="bg-white shadow-sm">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <NuxtLink to="/home" class="text-xl font-bold text-blue-600">
            Aristov Fasad
          </NuxtLink>
          
          <div class="flex space-x-6">
            <NuxtLink to="/home" class="text-gray-700 hover:text-blue-600">Главная</NuxtLink>
            <NuxtLink to="/about" class="text-gray-700 hover:text-blue-600">О нас</NuxtLink>
            <NuxtLink to="/services" class="text-gray-700 hover:text-blue-600">Услуги</NuxtLink>
            <NuxtLink to="/calculator" class="text-gray-700 hover:text-blue-600">Калькулятор</NuxtLink>
            <NuxtLink to="/portfolio" class="text-gray-700 hover:text-blue-600">Портфолио</NuxtLink>
            <NuxtLink to="/contacts" class="text-gray-700 hover:text-blue-600">Контакты</NuxtLink>
          </div>
        </div>
      </nav>
    </header>
    
    <main>
      <slot />
    </main>
    
    <footer class="bg-gray-800 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; {{ new Date().getFullYear() }} Aristov Fasad. Все права защищены.</p>
      </div>
    </footer>
  </div>
</template>