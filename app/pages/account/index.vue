<template>
	<div>
		<NuxtLink
			to="/"
			@click="authStore.reset"
		>
			Выход
		</NuxtLink>
	</div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

const authStore = useAuthStore();
</script>
