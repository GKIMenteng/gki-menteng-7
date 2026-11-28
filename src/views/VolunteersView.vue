<script setup>
import { ref, computed } from 'vue'
import { useChurchStore } from '@/stores/church'
import {
  MagnifyingGlassIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserGroupIcon,
} from '@heroicons/vue/24/outline'

const store = useChurchStore()
const search = ref('')
const roleFilter = ref('All')

const roles = computed(() => ['All', ...new Set(store.displayVolunteers.map((v) => v.role))])

const filteredVolunteers = computed(() =>
  store.displayVolunteers.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(search.value.toLowerCase()) ||
      v.role.toLowerCase().includes(search.value.toLowerCase())
    const matchesRole = roleFilter.value === 'All' || v.role === roleFilter.value
    return matchesSearch && matchesRole
  })
)

const roleStats = computed(() => {
  const map = {}
  store.displayVolunteers.forEach((v) => {
    map[v.role] = (map[v.role] || 0) + 1
  })
  return Object.entries(map).sort((a, b) => b[1] - a[1])
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-navy-50 to-white pt-20">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div v-reveal class="mb-12 text-center">
        <span class="eyebrow">{{ store.displayHome.volunteersBadge }}</span>
        <h1 class="mt-2 font-serif text-4xl font-bold text-royal-900 md:text-5xl">{{ store.displayHome.volunteersTitle }}</h1>
        <p class="mx-auto mt-4 max-w-2xl text-navy-600">
          {{ store.displayHome.volunteersDescription }}
        </p>
      </div>

      <!-- Stats grid -->
      <div class="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div
          v-for="([role, count], idx) in roleStats.slice(0, 4)"
          :key="role"
          v-reveal="{ delay: idx * 90 }"
          class="card group text-center"
        >
          <p class="font-serif text-3xl font-bold text-royal-900 transition-transform duration-500 ease-luxe group-hover:scale-110">
            {{ count }}
          </p>
          <p class="mt-1 text-xs uppercase tracking-wider text-navy-500">{{ role }}</p>
        </div>
      </div>

      <!-- Filters -->
      <div v-reveal="{ delay: 100 }" class="mb-8 flex flex-col gap-4 sm:flex-row">
        <div class="relative flex-1">
          <MagnifyingGlassIcon class="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
          <input
            v-model="search"
            type="text"
            placeholder="Search volunteers by name or role..."
            class="w-full rounded-xl border border-royal-100 bg-white py-3 pl-12 pr-4 text-navy-800 placeholder-navy-400 transition-all duration-300 ease-luxe focus:border-transparent focus:ring-2 focus:ring-royal-400"
          />
        </div>
        <select
          v-model="roleFilter"
          class="rounded-xl border border-royal-100 bg-white px-4 py-3 text-navy-800 transition-all duration-300 ease-luxe focus:border-transparent focus:ring-2 focus:ring-royal-400"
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
          class="card group overflow-hidden text-center"
        >
          <span
            class="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-400 to-gold-600 transition-transform duration-500 ease-luxe group-hover:scale-x-100"
          ></span>
          <div class="flex flex-col items-center">
            <div class="relative">
              <div
                class="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 shadow-luxury ring-4 ring-white transition-transform duration-500 ease-luxe group-hover:scale-105"
              >
                <span class="font-serif text-2xl font-bold text-white">{{ vol.avatar }}</span>
              </div>
              <span
                :class="[
                  'absolute bottom-0 right-0 h-5 w-5 rounded-full border-2 border-white',
                  vol.status === 'active' ? 'bg-emerald-500' : 'bg-gray-400',
                ]"
              ></span>
            </div>
            <h3 class="mt-4 font-serif text-lg font-bold text-royal-900">{{ vol.name }}</h3>
            <p class="text-sm font-medium text-gold-600">{{ vol.role }}</p>

            <div class="mt-4 w-full space-y-1.5 border-t border-royal-50 pt-4 text-xs text-navy-600">
              <p class="flex items-center justify-center gap-1.5 truncate">
                <EnvelopeIcon class="h-3.5 w-3.5 flex-shrink-0 text-royal-400" />
                <span class="truncate">{{ vol.email }}</span>
              </p>
              <p class="flex items-center justify-center gap-1.5">
                <PhoneIcon class="h-3.5 w-3.5 flex-shrink-0 text-royal-400" />
                {{ vol.phone }}
              </p>
              <p class="text-navy-400">Serving since {{ vol.joined }}</p>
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
