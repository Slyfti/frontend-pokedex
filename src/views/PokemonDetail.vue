<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { API_URL } from '../api'
import { useTeamStore } from '../stores/team'

interface PokemonDetails {
  id: number
  name: string
  height: number // decimetres
  weight: number // hectograms
  sprites: { other: { 'official-artwork': { front_default: string | null } } }
  types: { type: { name: string } }[]
  stats: { base_stat: number; stat: { name: string } }[]
}

const route = useRoute()
const team = useTeamStore()

const pokemon = ref<PokemonDetails | null>(null)
const loading = ref(true)
const notFound = ref(false)
const error = ref<string | null>(null)

async function getPokemon(name: string) {
  loading.value = true
  notFound.value = false
  error.value = null
  pokemon.value = null

  try {
    const response = await fetch(`${API_URL}/pokemon/${name}`)
    if (response.status === 404) {
      notFound.value = true
      return
    }
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }
    pokemon.value = await response.json()
    const displayName = name.charAt(0).toUpperCase() + name.slice(1)
    document.title = `${displayName} · Pokédex`
  } catch (err) {
    console.error(err)
    error.value = 'Impossible de charger ce Pokémon. Vérifiez votre connexion.'
  } finally {
    loading.value = false
  }
}

const inTeam = computed(() => pokemon.value !== null && team.has(pokemon.value.name))

// Check inTeam first: a Pokémon of a full team must still be removable
const teamButtonLabel = computed(() => {
  if (inTeam.value) return "Retirer de l'équipe"
  if (team.isFull) return 'Équipe complète'
  return "Ajouter à l'équipe"
})

function toggleTeam() {
  if (!pokemon.value) return
  if (inTeam.value) {
    team.remove(pokemon.value.name)
  } else {
    team.add({ id: pokemon.value.id, name: pokemon.value.name })
  }
}

// The component is reused when going from /pokemon/a to /pokemon/b,
// so onMounted would not run again: watch the param instead.
// immediate: true also loads on the first display.
watch(
  () => route.params.name,
  (name) => getPokemon(String(name)),
  { immediate: true },
)
</script>

<template>
  <RouterLink to="/">Retour à la liste</RouterLink>

  <p v-if="loading">Chargement…</p>
  <p v-else-if="notFound">Ce Pokémon n'existe pas.</p>
  <p v-else-if="error" class="error">{{ error }}</p>

  <article v-else-if="pokemon" class="pokemon">
    <img
      class="pokemon-artwork"
      :src="pokemon.sprites.other['official-artwork'].front_default ?? ''"
      :alt="pokemon.name"
    />
    <h2 class="pokemon-name">#{{ pokemon.id }} {{ pokemon.name }}</h2>

    <button type="button" :disabled="!inTeam && team.isFull" @click="toggleTeam">
      {{ teamButtonLabel }}
    </button>

    <ul class="pokemon-types">
      <li v-for="t in pokemon.types" :key="t.type.name" class="pokemon-type">
        {{ t.type.name }}
      </li>
    </ul>

    <p>Taille : {{ pokemon.height / 10 }} m</p>
    <p>Poids : {{ pokemon.weight / 10 }} kg</p>

    <table class="pokemon-stats">
      <tbody>
        <tr v-for="s in pokemon.stats" :key="s.stat.name">
          <th>{{ s.stat.name }}</th>
          <td>{{ s.base_stat }}</td>
        </tr>
      </tbody>
    </table>
  </article>
</template>

<style scoped>
.error {
  color: #c62828;
}

.pokemon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.pokemon-artwork {
  width: 256px;
  height: 256px;
}

.pokemon-name {
  margin: 0;
  text-transform: capitalize;
}

.pokemon-types {
  display: flex;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.pokemon-type {
  padding: 2px 8px;
  border: 1px solid #888;
  border-radius: 999px;
  font-size: 0.8em;
}

.pokemon-stats th {
  text-align: left;
  padding-right: 16px;
}
</style>
