<template>
	<NuxtLink
		:to="`/catalog/${product.id}`"
		class="card"
		@mouseenter="isHovered = true"
		@mouseleave="isHovered = false"
	>
		<div class="card__image">
			<span
				v-if="product.discount > 0"
				class="card__discount"
			>
				-{{ product.discount }}%
			</span>
			<span v-else></span>
			<AddFavorite
				:id="product.id"
				:is-shown="isHovered"
			/>
		</div>
		<div class="card__footer">
			<div class="card__name">{{ product.name }}</div>
			<div class="card__price">${{ product.price }}</div>
		</div>
	</NuxtLink>
</template>

<script setup lang="ts">
import type { IProduct } from '~/interfaces/product.interface';

const { product } = defineProps<{
	product: IProduct;
}>();

const { imageUrl } = useApi();
const image = ref(`url(${imageUrl}${product.images[0]})`);

const isHovered = ref(false);
</script>

<style scoped>
.card {
	display: flex;
	flex-direction: column;
	gap: 24px;
	width: 100%;
	text-decoration: none;

	&__image {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		aspect-ratio: 1/1;
		border-radius: 8px;
		min-width: 320px;
		width: 100%;
		padding: 16px;
		background-size: cover;
		background-repeat: no-repeat;
		background-image: v-bind(image);
	}

	&__discount {
		background-color: var(--color-accent);
		border-radius: 4px;
		padding: 2px 8px;
		font-size: 12px;
		color: var(--color-white-light);
	}

	&__footer {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	&__name {
		font-size: 20px;
		line-height: 26px;
		color: var(--color-black);
	}

	&__price {
		font-size: 20px;
		font-weight: 500;
		text-transform: capitalize;
		line-height: 26px;
		color: var(--color-accent);
	}
}
</style>
