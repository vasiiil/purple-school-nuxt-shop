<template>
	<div>
		<div>Index Page: {{ val1 }}</div>
		<InputField
			v-model="val1"
			variant="gray"
			placeholder="Placeholder"
		/>
		<div>Index Page: {{ val2 }}</div>
		<InputField
			v-model="val2"
			variant="black"
			placeholder="Placeholder"
		/>
		<div>
			<Icon name="icons:tw" />
			<Icon name="icons:inst" />
			<Icon name="icons:fb" />
			<Icon name="icons:in" />
		</div>
		<div>
			<NuxtLink to="/about">About</NuxtLink>
		</div>
		<div>
			<button @click="goTo">GoTo About</button>
		</div>
	</div>
</template>

<script setup lang="ts">
useSeoMeta({
	title: 'Магазин Shoppe',
	description: 'Магазин Shoppe с ювелирными изделиями.',
	ogDescription: 'Магазин Shoppe с ювелирными изделиями.',
});
function goTo() {
	navigateTo('/about');
}

const val1 = ref<string>('');
const val2 = ref<string>('');
</script>
