<script setup lang="ts">
import { useTeamStore } from '../stores/team'

export interface Pokemon {
  name: string
  url: string
}

defineProps<{
  pokemon: Pokemon
  id: number
}>()

const team = useTeamStore()
</script>

<template>
  <RouterLink :to="{ name: 'pokemon', params: { name: pokemon.name } }" class="pokemon">
    <img
      class="pokemon-sprite"
      :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`"
      :alt="pokemon.name"
    />
    <div class="pokemon-meta">
      <h4 class="pokemon-name">{{ pokemon.name }}</h4>
      <span class="pokemon-id">#{{ id }}</span>
    </div>
    <span v-if="team.has(pokemon.name)" class="pokemon-in-team">Dans l'équipe</span>
  </RouterLink>
</template>

<style scoped>
.pokemon-in-team {
  font-size: 0.8em;
  font-weight: bold;
}

.pokemon {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px #888 solid;
  padding: 12px 16px;
  gap: 8px;
  color: inherit;
  text-decoration: none;
}

.pokemon-sprite {
  width: 96px;
  height: 96px;
}

.pokemon-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.pokemon-name {
  margin: 0;
  padding: 0;
  text-transform: capitalize;
}

.pokemon-id {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.8em;
}
</style>
