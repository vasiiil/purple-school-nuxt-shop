export const useFavoritesStore = defineStore(
	'favorites',
	() => {
		const authStore = useAuthStore();
		const favoriteIds = ref<number[]>([]);

		function addToFavorites(id: number) {
			favoriteIds.value.push(id);
		}
		function removeFromFavorites(id: number) {
			favoriteIds.value = favoriteIds.value.filter((f) => f !== id);
		}
		function toggleFavorite(id: number) {
			if (isFavorite(id)) {
				removeFromFavorites(id);
			} else {
				addToFavorites(id);
			}
			save();
		}
		function isFavorite(id: number) {
			return favoriteIds.value.findIndex((f) => f === id) > -1;
		}

		async function save() {
			if (!authStore.email) {
				return;
			}
			await $fetch<{ success: boolean }>('/api/favorites', {
				method: 'POST',
				body: {
					email: authStore.email,
					ids: favoriteIds.value,
				},
			});
		}
		async function restore() {
			favoriteIds.value = await $fetch<number[]>('/api/favorites', {
				query: {
					email: authStore.email,
				},
			});
		}

		return {
			favoriteIds,
			toggleFavorite,
			isFavorite,
			restore,
		};
	},
	{ persist: true }
);
