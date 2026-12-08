<script setup lang="ts">
import { MAX_TEAM_SIZE, useTeamStore } from './stores/team'

const team = useTeamStore()
</script>

<template>
  <header class="header">
    <RouterLink to="/" class="home-link"><h1>Pokédex</h1></RouterLink>
    <RouterLink to="/equipe">Mon équipe ({{ team.count }}/{{ MAX_TEAM_SIZE }})</RouterLink>
  </header>
  <RouterView />
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.home-link {
  color: inherit;
  text-decoration: none;
}
</style>
