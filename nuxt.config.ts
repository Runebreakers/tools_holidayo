// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-04-03',
    devtools: {enabled: false},
    ssr: false,
    modules: [
        '@nuxtjs/supabase',
        '@nuxtjs/tailwindcss',
        'nuxt-svgo',
        '@nuxt/eslint',
    ],
    svgo: {
        defaultImport: 'component',
    },
    build: {
        transpile: ['@iconify/vue'],
    },
    app: {
        head: {
            htmlAttrs: {
                'data-theme': 'light',
            },
        },
    },
    runtimeConfig: {
        adminKey: process.env.NUXT_HOLIDAYO_ADMIN_API_KEY!,
    },
});
