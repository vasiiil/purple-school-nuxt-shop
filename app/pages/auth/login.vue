<template>
	<div>
		<h1>Мой аккаунт</h1>
		<form class="login-form">
			<div class="login-form__fields">
				<InputField
					v-model="email"
					variant="gray"
					placeholder="Email"
				/>
				<InputField
					v-model="password"
					variant="gray"
					placeholder="Пароль"
					type="password"
				/>
			</div>
			<div class="login-form__actions">
				<ActionButton @click.stop.prevent="onLoginClick">Вход</ActionButton>
				<NuxtLink to="/auth/restore">Забыли пароль?</NuxtLink>
			</div>
		</form>
	</div>
</template>

<script setup lang="ts">
import type { ILoginResponse } from '~/interfaces/auth.interface';

const email = ref<string | undefined>();
const password = ref<string | undefined>();

const { apiUrl } = useApi();
const authStore = useAuthStore();
const favoritesStore = useFavoritesStore();
async function onLoginClick() {
	const data = await $fetch<ILoginResponse>(`${apiUrl}/auth/login`, {
		method: 'POST',
		body: {
			email: email.value,
			password: password.value,
		},
	});
	authStore.setToken(data.token);
	authStore.setEmail(data.user.email);
	favoritesStore.restore();

	navigateTo('/account');
}
</script>

<style scoped>
.login-form {
	display: flex;
	flex-direction: column;
	gap: 70px;

	max-width: 500px;
	margin: 0 auto;
	margin-top: 64px;

	&__fields {
		display: flex;
		flex-direction: column;
		gap: 46px;
	}

	&__actions {
		display: flex;
		flex-direction: column;
		gap: 12px;

		a {
			text-decoration: none;
			margin: 0 auto;
			color: var(--color-black);

			&:hover {
				color: var(--color-black-hover);
			}
		}
	}
}
</style>
