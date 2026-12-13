import { createRouter, createWebHistory } from 'vue-router'
import PokemonList from './components/PokemonList.vue'
import PokemonDetail from './views/PokemonDetail.vue'
import NotFound from './views/NotFound.vue'
import TeamView from './views/TeamView.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'list', component: PokemonList },
    { path: '/pokemon/:name', name: 'pokemon', component: PokemonDetail },
    { path: '/equipe', name: 'team', component: TeamView },
    // Catch-all: must stay last
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ],
})

// Default title; detail pages override it once their data is loaded
router.afterEach(() => {
  document.title = 'Pokédex'
})
