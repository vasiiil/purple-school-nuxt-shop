<template>
	<NuxtLayout>
		<main class="main-content">
			<NuxtPage />
		</main>
	</NuxtLayout>
</template>

<script setup lang="ts">
import '~/assets/styles/main.css';
</script>

<style scoped>
.main-content {
	margin: 0 auto;
	max-width: 1248px;
	padding: 40px 16px;
}
.page-transition {
	&-enter-active,
	&-leave-active {
		transition: all 0.2s;
	}
	&-enter-from,
	&-leave-to {
		opacity: 0;
	}
}
</style>
