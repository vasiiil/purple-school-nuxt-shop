<template>
	<div>Dynamic Catalog: {{ data?.product.name }}</div>
</template>

<script setup lang="ts">
import type { IProduct } from '~/interfaces/product.interface';

const route = useRoute();
const { apiUrl } = useApi();
const { data } = await useFetch<{ product: IProduct }>(
	`${apiUrl}/products/${route.params.id}`
);
useSeoMeta({
	title: `Купить - ${data.value?.product.name}`,
	description: data.value?.product.short_description,
});
</script>
