import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  css: ['./app/styles/main.css'],
  app: {
    head: {
      title: 'RedditMaps — Reddit, but make it a map.',
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap',
        },
      ],
    },
  },
  routeRules: {
    '/': {
      prerender: true,
      headers: {
        'Cache-Control': 'public, max-age=0, s-maxage=31536000, stale-while-revalidate=86400',
      },
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  devServer: {
    port: 6161,
  },
  experimental: {
    viteEnvironmentApi: true,
  },
})
