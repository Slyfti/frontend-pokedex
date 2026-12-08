<script setup lang="ts">
import { onMounted, ref } from 'vue'
import PokemonCard, { type Pokemon } from './PokemonCard.vue'

const pokemons = ref<Pokemon[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const API_URL = import.meta.env.VITE_API_URL || 'https://pokeapi.co/api/v2'

// https://pokeapi.co/api/v2/pokemon/1/ -> 1
function parseId(url: string): number {
  return Number(url.split('/').filter(Boolean).pop())
}

async function getPokemonList() {
  const url = API_URL + '/pokemon/';
  console.log(url)
  const options = {method: 'GET'};

  loading.value = true;
  error.value = null;

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    pokemons.value = data.results;
  } catch (err) {
    console.error(err);
    error.value = 'Impossible de charger les Pokémon. Vérifiez votre connexion.';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  getPokemonList();

})
</script>

<template>
  <p v-if="loading">Chargement…</p>
  <p v-else-if="error" class="error">{{ error }}</p>
  <div v-else class="pokemon-list">
    <PokemonCard
      v-for="pokemon in pokemons"
      :key="pokemon.url"
      :pokemon="pokemon"
      :id="parseId(pokemon.url)"
    />
  </div>
</template>

<style scoped>
.error {
  color: #c62828;
}

.pokemon-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
}
</style>
