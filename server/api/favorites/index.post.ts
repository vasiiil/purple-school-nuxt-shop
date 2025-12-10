import type { ICreateFavorite } from '~/interfaces/favorite.interface';

export default defineEventHandler(async (event) => {
	const { email, ids } = await readBody<ICreateFavorite>(event);
	await useStorage('db').setItem(email, ids);

	return { success: true };
});
