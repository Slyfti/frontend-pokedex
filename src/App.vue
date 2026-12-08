<template>
  <header>
    <RouterLink to="/" class="home-link"><h1>Pokédex</h1></RouterLink>
  </header>
  <RouterView />
</template>

<style scoped>
.home-link {
  color: inherit;
  text-decoration: none;
}
</style>
