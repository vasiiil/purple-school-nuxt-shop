<template>
	<div class="footer">
		<hr />
		<div class="footer__top">
			<ul>
				<li><NuxtLink to="#">Контакты</NuxtLink></li>
				<li><NuxtLink to="#">Условия покупки </NuxtLink></li>
				<li><NuxtLink to="#">Доставка и возврат</NuxtLink></li>
			</ul>
			<div class="footer__form">
				<InputField
					variant="black"
					placeholder="Ваш email для акций и предложений"
				/>
				<button class="footer__subscribe">
					<Icon
						name="icons:arrow-right"
						size="8px"
					/>
				</button>
			</div>
		</div>
		<div class="footer__bottom">
			<div>© {{ new Date().getFullYear() }} Shoppe</div>
			<div class="footer__social">
				<NuxtLink to="#">
					<Icon
						name="icons:in"
						size="30px"
					/>
				</NuxtLink>
				<NuxtLink to="#">
					<Icon
						name="icons:fb"
						size="30px"
					/>
				</NuxtLink>
				<NuxtLink to="#">
					<Icon
						name="icons:inst"
						size="30px"
					/>
				</NuxtLink>
				<NuxtLink to="#">
					<Icon
						name="icons:tw"
						size="30px"
					/>
				</NuxtLink>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts"></script>

<style scoped>
.footer {
	margin: 0 auto;
	padding: 0 16px;
	max-width: 1248px;
	display: flex;
	flex-direction: column;
	gap: 50px;

	hr {
		border: none;
		border-bottom: 1px solid var(--color-gray);
		height: 1px;
	}

	.footer__top {
		display: flex;
		justify-content: space-between;

		ul {
			padding: 0;
			display: flex;
			gap: 30px;
			list-style: none;

			a {
				font-weight: 400;
				font-size: 16px;
				text-transform: uppercase;
				text-decoration: none;
				color: var(--color-dark-gray);

				&:hover {
					color: var(--color-black);
				}
			}
		}
	}

	.footer__bottom {
		display: flex;
		justify-content: space-between;
	}

	.footer__social {
		display: flex;
		gap: 20px;

		a {
			color: var(--color-dark-gray);

			&:hover {
				color: var(--color-black);
			}
		}
	}

	.footer__form {
		position: relative;

		input {
			min-width: 380px;
		}

		.footer__subscribe {
			position: absolute;
			right: 0;
			top: 10px;
			background: none;
			border: none;
		}
	}
}
</style>
