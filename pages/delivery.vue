<template>
  <div class="min-h-screen relative overflow-hidden">
    <div class="relative z-10 min-h-screen flex items-center justify-center">
      <main class="pt-16 ">
        <section class="py-20 px-4">
          <div class="max-w-4xl mx-auto">
            <div class="text-center mb-12">
              <h1 class="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-2xl">
                Сроки выполнения работ
              </h1>
            </div>
            
            <div class="prose prose-lg prose-invert max-w-none mx-auto">
              <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white border-opacity-20">
                <p class="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 text-center italic">
                  Точные сроки и качественное выполнение работ
                </p>
                
                <div class="space-y-6">
                  <div class="border-b border-white border-opacity-20 pb-6 last:border-b-0">
                    <h3 class="text-xl font-semibold text-white mb-3">График работы</h3>
                    <p class="text-gray-200 leading-relaxed">
                      Мы проводим работы в будние дни, включая субботу. 
                      В воскресенье - выходной день. 
                      Работы выполняются исключительно в сухую погоду, 
                      без дождя и снега, чтобы обеспечить максимальное качество исполнения.
                    </p>
                  </div>
                  
                  <div class="border-b border-white border-opacity-20 pb-6 last:border-b-0">
                    <h3 class="text-xl font-semibold text-white mb-3">Индивидуальный подход</h3>
                    <p class="text-gray-200 leading-relaxed">
                      Сроки выполнения работ зависят от типа и объема работ, 
                      а также от погодных условий. 
                      Каждый проект индивидуален, и точные сроки согласовываются 
                      после проведения замеров и оценки объекта специалистом.
                    </p>
                  </div>
                  
                  <div class="border-b border-white border-opacity-20 pb-6 last:border-b-0">
                    <h3 class="text-xl font-semibold text-white mb-3">Средние сроки выполнения</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div class= "bg-opacity-10 rounded-lg p-4">
                        <h4 class="font-medium text-white">Фасадные работы</h4>
                        <p class="text-gray-300 text-sm">От 7 до 21 дня в зависимости от сложности</p>
                      </div>
                      <div class=" bg-opacity-10 rounded-lg p-4">
                        <h4 class="font-medium text-white">Кровельные работы</h4>
                        <p class="text-gray-300 text-sm">От 5 до 14 дней в зависимости от типа кровли</p>
                      </div>
                      <div class=" bg-opacity-10 rounded-lg p-4">
                        <h4 class="font-medium text-white">Утепление</h4>
                        <p class="text-gray-300 text-sm">От 10 до 30 дней в зависимости от площади</p>
                      </div>
                      <div class=" bg-opacity-10 rounded-lg p-4">
                        <h4 class="font-medium text-white">Гидроизоляция</h4>
                        <p class="text-gray-300 text-sm">От 3 до 10 дней в зависимости от типа работ</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="border-b border-white border-opacity-20 pb-6 last:border-b-0">
                    <h3 class="text-xl font-semibold text-white mb-3">Консультация специалиста</h3>
                    <p class="text-gray-200 leading-relaxed">
                      После замеров и осмотра объекта наш специалист предоставит 
                      подробную информацию о сроках выполнения работ, 
                      учетом всех особенностей вашего проекта. 
                      Мы стремимся выполнить работы максимально быстро и качественно.
                    </p>
                  </div>
                  
                  <div class="pt-6">
                    <p class="text-gray-200 leading-relaxed">
                      Обращайтесь к нам за консультацией и точным расчетом сроков - 
                      мы всегда готовы ответить на все вопросы и предложить 
                      оптимальные решения для вашего проекта.
                    </p>
                  </div>
                </div>
                
                <div class="text-center pt-8 mt-8 border-t border-white border-opacity-20">
                  <NuxtLink 
                    to="/contacts" 
                    class="inline-block px-8 py-4  bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-all font-medium text-lg border border-white border-opacity-30 backdrop-blur-sm"
                  >
                    Записаться на замеры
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
definePageMeta({
  layout: 'delivery'
})
</script>