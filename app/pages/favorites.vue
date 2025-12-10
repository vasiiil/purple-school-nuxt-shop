<template>
	<div class="catalog__grid">
		<CatalogCard
			v-for="product of products"
			:key="`favorite-catalog-card-${product.id}`"
			:product="product"
		/>
	</div>
</template>

<script setup lang="ts">
import type { IProduct } from '~/interfaces/product.interface';

useSeoMeta({
	title: 'Избранное',
	description: 'Избранные товары.',
	ogDescription: 'Избранные товары.',
});

const favoriteStore = useFavoritesStore();
const products = ref<IProduct[]>([]);

const { apiUrl } = useApi();

watchEffect(async () => {
	const data = await Promise.all(
		favoriteStore.favoriteIds.map((id) =>
			$fetch<{ product: IProduct }>(`${apiUrl}/products/${id}`)
		)
	);
	products.value = data.map((el) => el.product);
});
</script>

<style scoped>
.catalog__grid {
	display: grid;
	width: 100%;
	grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
	gap: 64px 12px;
}
</style>
