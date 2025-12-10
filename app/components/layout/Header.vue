<template>
	<div class="header">
		<NuxtLink to="/">
			<IconLogo />
		</NuxtLink>
		<div class="header__content">
			<div class="header__menu">
				<NuxtLink to="/catalog">Магазин</NuxtLink>
				<NuxtLink to="/about">О нас</NuxtLink>
			</div>
			<div class="header__hr"></div>
			<div class="header__icons">
				<NuxtLink to="#">
					<Icon
						name="icons:search"
						size="21px"
					/>
				</NuxtLink>
				<NuxtLink to="/cart">
					<Icon
						name="icons:cart"
						size="21px"
					/>
				</NuxtLink>
				<NuxtLink to="/favorites">
					<Icon
						name="icons:favorite"
						size="21px"
					/>
				</NuxtLink>
				<NuxtLink to="/account">
					<Icon
						name="icons:user"
						size="21px"
					/>
				</NuxtLink>
			</div>
		</div>
	</div>
</template>

<style scoped>
.header {
	margin: 48px auto 0;
	padding: 0 16px;
	max-width: 1248px;
	display: flex;
	justify-content: space-between;
	border-bottom: 1px solid var(--color-gray);

	&__content {
		display: flex;
		align-items: center;
		gap: 60px;
	}

	&__menu {
		display: flex;
		gap: 60px;

		a {
			font-size: 16px;
			line-height: 27px;
			color: var(--color-black);
			text-decoration: none;
			padding-bottom: 48px;

			&:hover {
				color: var(--color-dark-gray);
			}

			&.router-link-active {
				border-bottom: 1px solid var(--color-black);
			}
		}
	}

	&__hr {
		height: 17px;
		margin-top: 4px;
		align-self: flex-start;
		border-left: 1px solid var(--color-dark-gray);
	}

	&__icons {
		display: flex;
		gap: 40px;
		align-items: center;

		a {
			color: var(--color-black);
			padding-bottom: 48px;

			&:hover {
				color: var(--color-dark-gray);
			}

			&.router-link-active {
				border-bottom: 1px solid var(--color-black);
			}
		}
	}
}
</style>
