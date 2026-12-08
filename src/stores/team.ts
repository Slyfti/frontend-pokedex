import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export interface TeamMember {
  id: number
  name: string
}

export const MAX_TEAM_SIZE = 6
const STORAGE_KEY = 'team'

function loadTeam(): TeamMember[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    // Corrupted value in localStorage: start with an empty team
    return []
  }
}

export const useTeamStore = defineStore('team', () => {
  // State
  const members = ref<TeamMember[]>(loadTeam())

  // Getters
  const count = computed(() => members.value.length)
  const isFull = computed(() => count.value >= MAX_TEAM_SIZE)

  function has(name: string): boolean {
    return members.value.some((member) => member.name === name)
  }

  // Actions: the rules (no duplicate, max 6) are enforced here, not only by the button
  function add(member: TeamMember) {
    if (has(member.name) || isFull.value) return
    members.value = [...members.value, member]
  }

  function remove(name: string) {
    members.value = members.value.filter((member) => member.name !== name)
  }

  // Bonus: keep the team after a page reload
  watch(members, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)))

  return { members, count, isFull, has, add, remove }
})
