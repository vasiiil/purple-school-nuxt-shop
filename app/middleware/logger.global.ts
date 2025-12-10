export default defineNuxtRouteMiddleware((to, from) => {
	if (import.meta.client) {
		console.log('global middleware logger', { from, to });
	}
});
