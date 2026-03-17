// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  ssr: false,
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@nuxt/image',
    '@nuxtjs/color-mode',
    // '@nuxtjs/icon'
  ],
  app: {
    head: {
      title: 'Aristov Fasad',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: 'Профессиональные фасадные и кровельные работы' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/icons/aristfasad.png' }
      ]
    }
  },
  googleFonts: {
    families: {
      'Roboto': [300, 400, 500, 700],
      'Ginzel': [300, 400, 500, 700],
      'Bodoni Moda': [300, 400, 500, 700],
      'Satisfy': [300, 400, 500, 700],
      'Caveat': [300, 400, 500, 700],
    },
    display: 'swap'
  },

  colorMode: {
    preference: 'light'
  },

  nitro: {
    preset: 'static'
  },

  devtools: { enabled: false }
})
