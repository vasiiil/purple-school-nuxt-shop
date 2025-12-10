<template>
	<button
		v-show="isShown || favoriteStore.isFavorite(id)"
		class="add-favorite-button"
		@click.stop.prevent="onClick"
	>
		<Icon
			name="icons:favorite-add"
			size="18px"
		/>
	</button>
</template>

<script setup lang="ts">
const { id, isShown } = defineProps<{
	id: number;
	isShown: boolean;
}>();

const favoriteStore = useFavoritesStore();
function onClick() {
	favoriteStore.toggleFavorite(id);
}
</script>

<style scoped>
.add-favorite-button {
	background: none;
	border: none;
	cursor: pointer;
}
</style>
