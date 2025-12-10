import type { SitemapUrlInput } from '@nuxtjs/sitemap';
import type { IGetProductsResponse } from '~/interfaces/product.interface';
import { useApi } from '~/composables/useApi';

export default defineSitemapEventHandler(async () => {
	const { apiUrl } = useApi();
	const products = await $fetch<IGetProductsResponse>(`${apiUrl}/products`, {
		query: {
			limit: 1000,
			offset: 0,
		},
	});
	const pages = products.products.map((p) => ({
		loc: `/catalog/${p.id}`,
		changefreq: 'daily',
		priority: 0.7,
	})) satisfies SitemapUrlInput[];
	return pages;
});
