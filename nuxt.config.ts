// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: {
		enabled: true,
		timeline: {
			enabled: true,
		},
	},
	nitro: {
		storage: {
			db: {
				driver: 'fs-lite',
				base: './db'
			},
		},
	},
	runtimeConfig: {
		token: '',
		public: {
			apiurl: '',
			imageurl: '',
		},
	},
	icon: {
		customCollections: [
			{
				prefix: 'icons',
				dir: './app/assets/icons',
			},
		],
	},
	postcss: {
		plugins: {
			'postcss-nested': {},
		},
	},
	app: {
		pageTransition: {
			name: 'page-transition',
			mode: 'out-in',
		},
		head: {
			title: 'Магазин Shoppe',
			htmlAttrs: {
				lang: 'ru',
			},
			link: [
				{
					rel: 'icon',
					type: 'image/png',
					href: '/favicon-32x32.png',
				},
				{
					rel: 'manifest',
					href: '/manifest.webmanifest',
					crossorigin: 'anonymous',
				},
				{
					rel: 'stylesheet',
					href: 'https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css',
				},
			],
		},
	},
	robots: {
		disallow: ['/account'],
	},
	sitemap: {
		sources: ['/api/sitemap/urls'],
		defaults: {
			lastmod: new Date().toISOString(),
			priority: 0.5,
			changefreq: 'weekly',
		},
	},

	modules: [
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxt/image',
		'@nuxt/scripts',
		'@nuxt/icon',
		'@pinia/nuxt',
		'pinia-plugin-persistedstate/nuxt',
		'@nuxtjs/sitemap',
		'@nuxtjs/robots',
	],
});
