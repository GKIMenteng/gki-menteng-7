<script setup>
import { ref, computed } from 'vue'
import { useChurchStore } from '@/stores/church'
import SubroleIcon from '@/components/admin/SubroleIcon.vue'
import {
  ComputerDesktopIcon,
  MagnifyingGlassIcon,
  MusicalNoteIcon,
  SpeakerWaveIcon,
  UserGroupIcon,
  VideoCameraIcon,
} from '@heroicons/vue/24/outline'

const store = useChurchStore()
const search = ref('')
const roleFilter = ref('All')
const roleIcons = {
  Musician: MusicalNoteIcon,
  Streaming: VideoCameraIcon,
  Multimedia: ComputerDesktopIcon,
  Soundman: SpeakerWaveIcon,
}

const rolesFor = (volunteer) =>
  Array.isArray(volunteer.roles) ? volunteer.roles : volunteer.role ? [volunteer.role] : []
const subrolesFor = (volunteer) =>
  Array.isArray(volunteer.subroles)
    ? volunteer.subroles
    : volunteer.subrole
      ? [volunteer.subrole]
      : []

const roles = computed(() => ['All', ...new Set(store.displayVolunteers.flatMap(rolesFor))])

const filteredVolunteers = computed(() =>
  store.displayVolunteers.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(search.value.toLowerCase()) ||
      rolesFor(v).some((role) => role.toLowerCase().includes(search.value.toLowerCase())) ||
      subrolesFor(v).some((role) => role.toLowerCase().includes(search.value.toLowerCase()))
    const matchesRole = roleFilter.value === 'All' || rolesFor(v).includes(roleFilter.value)
    return matchesSearch && matchesRole
  })
)

const roleStats = computed(() => {
  const map = {}
  store.displayVolunteers.forEach((v) => {
    rolesFor(v).forEach((role) => {
      map[role] = (map[role] || 0) + 1
    })
  })
  return Object.entries(map).sort((a, b) => b[1] - a[1])
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-navy-50 to-white pt-20">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div v-reveal class="relative isolate mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-royal-950 via-royal-900 to-navy-950 px-5 py-12 text-center shadow-luxury sm:px-10 sm:py-16">
        <div class="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full bg-gold-400/15 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-28 -left-8 -z-10 h-64 w-64 rounded-full bg-royal-400/20 blur-3xl"></div>
        <span class="eyebrow text-gold-300">{{ store.displayHome.volunteersBadge }}</span>
        <h1 class="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">{{ store.displayHome.volunteersTitle }}</h1>
        <p class="mx-auto mt-4 max-w-2xl text-sm leading-7 text-navy-100 sm:text-base">
          {{ store.displayHome.volunteersDescription }}
        </p>
      </div>

      <!-- Stats grid -->
      <div v-if="roleStats.length" class="mb-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        <div
          v-for="([role, count], idx) in roleStats.slice(0, 4)"
          :key="role"
          v-reveal="{ delay: idx * 90 }"
          class="card group text-center !p-4 sm:!p-5"
        >
          <p class="font-serif text-3xl font-bold text-royal-900 transition-transform duration-500 ease-luxe group-hover:scale-110">
            {{ count }}
          </p>
          <p class="mt-1 text-xs uppercase tracking-wider text-navy-500">{{ role }}</p>
        </div>
      </div>

      <!-- Filters -->
      <div v-reveal="{ delay: 100 }" class="mb-8 grid gap-3 rounded-2xl border border-royal-100/80 bg-white p-3 shadow-card sm:grid-cols-[minmax(0,1fr)_220px] sm:p-4">
        <div class="relative flex-1">
          <MagnifyingGlassIcon class="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
          <input
            v-model="search"
            type="search"
            aria-label="Search volunteers by name or role"
            placeholder="Search volunteers by name or role..."
            class="w-full rounded-xl border border-royal-100 bg-white py-3 pl-12 pr-4 text-navy-800 placeholder-navy-400 transition-all duration-300 ease-luxe focus:border-transparent focus:ring-2 focus:ring-royal-400"
          />
        </div>
        <select
          v-model="roleFilter"
          aria-label="Filter volunteers by role"
          class="input-luxe"
        >
          <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
        </select>
      </div>

      <!-- Volunteer cards -->
      <TransitionGroup
        appear
        name="list"
        tag="div"
        class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <div
          v-for="vol in filteredVolunteers"
          :key="vol.id"
          class="card group overflow-hidden text-center !p-0"
        >
          <span class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300"></span>
          <div class="flex h-full flex-col items-center px-4 pb-5 pt-7 sm:px-5">
            <div class="relative">
              <div
                class="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 shadow-luxury ring-4 ring-white transition-transform duration-500 ease-luxe group-hover:scale-105"
              >
                <span class="font-serif text-2xl font-bold text-white">{{ vol.avatar }}</span>
              </div>
              <span :class="[
                'absolute -bottom-1 -right-8 rounded-full border border-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider shadow-sm',
                vol.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-navy-100 text-navy-600',
              ]">{{ vol.status || 'active' }}</span>
            </div>
            <h3 class="mt-4 font-serif text-lg font-bold text-royal-900">{{ vol.name }}</h3>
            <div class="mt-2 flex flex-wrap justify-center gap-1.5">
              <span v-for="role in rolesFor(vol)" :key="role" class="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-2.5 py-1 text-[11px] font-semibold text-royal-800">
                <component :is="roleIcons[role] || UserGroupIcon" class="h-3.5 w-3.5" />{{ role }}
              </span>
            </div>
            <div v-if="rolesFor(vol).includes('Musician') && subrolesFor(vol).length" class="mt-2 flex flex-wrap justify-center gap-1.5">
              <span v-for="subrole in subrolesFor(vol)" :key="subrole" :title="subrole" class="flex min-h-12 min-w-[52px] flex-col items-center justify-center gap-0.5 rounded-lg bg-gold-50 px-1 py-1 text-gold-700">
                <SubroleIcon class="h-5 w-5" :name="subrole" />
                <span class="text-center text-[9px] font-medium leading-tight">{{ subrole }}</span>
              </span>
            </div>

            <div class="mt-auto w-full space-y-1.5 border-t border-royal-50 pt-4 text-xs text-navy-600">
              <p v-if="vol.joined" class="text-navy-400">Serving since {{ vol.joined }}</p>
            </div>
          </div>
        </div>
      </TransitionGroup>

      <div v-if="filteredVolunteers.length === 0" class="py-20 text-center text-navy-500">
        <UserGroupIcon class="mx-auto mb-4 h-12 w-12 text-royal-200" />
        <p class="text-lg">No volunteers match your search.</p>
      </div>
    </div>
  </div>
</template>
