<template>
	<div>
		<h1 class="left">Каталог товаров</h1>
		<div class="catalog">
			<div class="catalog__filter">
				<div class="catalog__filter-search">
					<InputField
						v-model="search"
						variant="gray"
						placeholder="Поиск..."
					/>
					<Icon
						name="icons:search"
						size="18px"
					/>
				</div>
				<SelectField
					v-model="categoryId"
					:options="options"
				/>
			</div>
			<div class="catalog__grid">
				<CatalogCard
					v-for="product of productsData?.products"
					:key="`catalog-card-${product.id}`"
					:product="product"
				/>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';
import type { IGetCategoriesResponse } from '~/interfaces/category.interface';
import type { IGetProductsResponse } from '~/interfaces/product.interface';

useSeoMeta({
	title: 'Каталог товаров',
	description: 'Каталог товаров магазина Shoppe с ювелирными изделиями.',
	ogDescription: 'Каталог товаров магазина Shoppe с ювелирными изделиями.',
});
const { apiUrl } = useApi();

const route = useRoute();
const router = useRouter();

const { data } = await useFetch<IGetCategoriesResponse>(`${apiUrl}/categories`);

const categoryId = ref(route.query.category_id?.toString() ?? '');
const search = ref(route.query.search?.toString() ?? '');
const defaultOption = {
	value: '',
	label: 'Категории',
};
const options = computed(() => {
	return [defaultOption].concat(
		data.value?.categories.map((category) => ({
			value: `${category.id}`,
			label: category.name,
		})) ?? []
	);
});
watch([categoryId, search], () => {
	changeRoute(categoryId.value, search.value);
});
const changeRoute = useDebounceFn((categoryId, search) => {
	router.replace({
		query: { category_id: categoryId, search },
	});
}, 100);

const query = computed(() => ({
	limit: route.query.limit ?? 20,
	offset: route.query.offset ?? 0,
	category_id: route.query.category_id || undefined,
	search: route.query.search || undefined,
}));

const { data: productsData } = await useFetch<IGetProductsResponse>(
	`${apiUrl}/products`,
	{
		query,
	}
);
</script>

<style scoped>
.catalog {
	display: flex;
	gap: 36px;

	&__filter {
		width: 260px;
		display: flex;
		flex-direction: column;
		gap: 24px;

		&-search {
			position: relative;

			.iconify {
				position: absolute;
				top: 12px;
				right: 8px;
			}
		}
	}

	&__grid {
		display: grid;
		width: 100%;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 64px 12px;
	}
}
</style>
