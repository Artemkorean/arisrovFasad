<template>
  <div class="min-h-screen">
      <main class="pt-16">
        <section class="py-20 px-4">
          <div class="max-w-4xl mx-auto">
            <div class="text-center mb-12">
              <h1 class="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-2xl">
                О компании
              </h1>
            </div>
            
            <div class="prose prose-lg prose-invert max-w-none">
              <div class="bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white border-opacity-20">
                <p class="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 text-center italic">
                  "Создаем уют и эстетику для вашего дома"
                </p>
                
                <p class="text-lg text-gray-200 leading-relaxed mb-6">
                  Компания <strong>Aristov Fasad</strong> — ваш надежный партнер в создании красивого и прочного фасада. 
                  Мы работаем на рынке более 10 лет, за это время выполнили сотни проектов разной сложности, 
                  от частных домов до крупных коммерческих объектов.
                </p>
                
                <p class="text-lg text-gray-200 leading-relaxed mb-6">
                  Наша миссия — сделать каждый дом уникальным и защищенным. 
                  Мы используем только современные материалы и передовые технологии, 
                  которые обеспечивают не только эстетичный внешний вид, 
                  но и надежную защиту от атмосферных воздействий.
                </p>
                
                <p class="text-lg text-gray-200 leading-relaxed mb-6">
                  В нашей команде работают опытные специалисты, которые знают все тонкости фасадных, 
                  кровельных и изоляционных работ. Каждый проект мы рассматриваем индивидуально, 
                  учитывая пожелания клиента и особенности объекта.
                </p>
                
                <p class="text-lg text-gray-200 leading-relaxed mb-6">
                  Мы гордимся тем, что наши работы отличаются высоким качеством, 
                  соблюдением сроков и доступной ценой. 
                  Каждый клиент получает гарантию на выполненные работы и 
                  возможность получить профессиональную консультацию.
                </p>
                
                <p class="text-lg text-gray-200 leading-relaxed mb-8">
                  Выбирая нас, вы получаете не просто исполнителя, 
                  а надежного партнера, который заботится о результате так же, 
                  как и вы. 
                  Доверьтесь профессионалам — и ваш дом будет радовать глаз и 
                  защищен от любых погодных условий долгие годы.
                </p>
                
                <div class="text-center pt-6 border-t border-white border-opacity-20">
                  <p class="text-gray-300 italic">
                    © {{ new Date().getFullYear() }} Aristov Fasad. 
                    Создаем уют для вашего дома с 2016 года.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
</template>

<script setup>
definePageMeta({
  layout: 'about'
})
</script>