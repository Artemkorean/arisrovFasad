// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@nuxt/image',
    '@nuxtjs/color-mode',
    // '@nuxtjs/icon'
  ],
  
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
  devtools: { enabled: false }
})
