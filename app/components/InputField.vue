<template>
	<input
		v-model="value"
		class="input-field"
		:class="variant"
	/>
</template>

<script setup lang="ts">
const { variant } = defineProps<{
	variant: 'gray' | 'black';
}>();
const value = defineModel<string>();
</script>

<style scoped>
.input-field {
	width: 100%;
	padding: 12px 0;
	background: none;
	border: none;
	color: var(--color-black);

	&::placeholder {
		color: var(--color-dark-gray);
	}

	&.gray {
		border-bottom: 1px solid var(--color-gray);
	}
	&.black {
		border-bottom: 1px solid var(--color-black);
	}
}
</style>
