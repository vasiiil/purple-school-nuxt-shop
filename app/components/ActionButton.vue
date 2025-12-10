<template>
	<button class="button" :class="color">
		<slot />
	</button>
</template>

<script setup lang="ts">
const { color = 'primary' } = defineProps<{
	color?: 'primary' | 'ghost';
}>();
</script>

<style scoped>
.button {
	cursor: pointer;

	padding: 16px;

	font-family: var(--font-family);
	font-size: 16px;
	font-weight: 700;

	border-radius: 4px;
	border-width: 1px;
	border-style: solid;
	border-color: var(--color-black);

	&.primary {
		background-color: var(--color-black);
		color: var(--color-white-light);
		&:hover {
			background-color: var(--color-black-hover);
		}
	}
	&.ghost {
		background-color: var(--color-white-light);
		color: var(--color-black);
		&:hover {
			color: var(--color-white-light);
			background-color: var(--color-black-hover);
		}
	}
}
</style>
