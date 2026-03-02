<template>
  <div class="min-h-screen relative overflow-hidden">
    <div class="relative z-10 min-h-screen flex flex-col">
      <main class="flex-grow pt-16">
        <section class="py-20 px-4">
          <div class="max-w-7xl mx-auto">
            <!-- Заголовок по центру с тенями -->
            <div class="flex flex-col items-center justify-center min-h-[60vh]">
              <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 text-center drop-shadow-2xl">
                Добро пожаловать
              </h1>
              <p class="text-xl md:text-2xl text-white max-w-3xl text-center drop-shadow-xl">
                Мы создаем уют и эстетику нашим клиентам
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'main'
})
</script>