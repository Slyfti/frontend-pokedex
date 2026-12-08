<script setup lang="ts">
import PokemonCard from '../components/PokemonCard.vue'
import { API_URL } from '../api'
import { useTeamStore } from '../stores/team'

const team = useTeamStore()
</script>

<template>
  <h2>Mon équipe</h2>

  <p v-if="team.count === 0">
    Votre équipe est vide. <RouterLink to="/">Choisir des Pokémon</RouterLink>
  </p>

  <ul v-else class="team-list">
    <li v-for="member in team.members" :key="member.name" class="team-member">
      <PokemonCard
        :pokemon="{ name: member.name, url: `${API_URL}/pokemon/${member.id}/` }"
        :id="member.id"
      />
      <!-- Outside the card: a button inside its RouterLink would also navigate -->
      <button type="button" @click="team.remove(member.name)">Retirer</button>
    </li>
  </ul>
</template>

<style scoped>
.team-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.team-member {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
