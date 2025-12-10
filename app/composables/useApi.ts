export function useApi() {
	const config = useRuntimeConfig();
	const apiUrl = config.public.apiurl;
	const imageUrl = config.public.imageurl;

	return { apiUrl, imageUrl };
}
