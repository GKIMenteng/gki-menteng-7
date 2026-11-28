<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import StatCard from '@/components/StatCard.vue'
import { useChurchStore } from '@/stores/church'
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  HomeIcon,
  NewspaperIcon,
  SparklesIcon,
  UserGroupIcon,
} from '@heroicons/vue/24/outline'

const church = useChurchStore()
const seeding = ref(false)
const message = ref('')
const error = ref('')

const isEmpty = computed(
  () => !church.news.length && !church.events.length && !church.volunteers.length,
)

const quickLinks = [
  { name: 'admin-home', label: 'Edit home content', description: 'Hero copy, stats, and call to action.', icon: HomeIcon },
  { name: 'admin-news', label: 'Manage news', description: 'Publish and edit church updates.', icon: NewspaperIcon },
  { name: 'admin-calendar', label: 'Manage calendar', description: 'Add services and special events.', icon: CalendarDaysIcon },
  { name: 'admin-volunteers', label: 'Manage volunteers', description: 'Keep the ministry team up to date.', icon: UserGroupIcon },
]

const seed = async () => {
  seeding.value = true
  message.value = ''
  error.value = ''
  try {
    await church.seedStarterContent()
    message.value = 'Starter content imported into Firestore.'
  } catch (err) {
    error.value = err?.message || 'Unable to import starter content.'
  } finally {
    seeding.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-8">
      <span class="eyebrow">Administration</span>
      <h1 class="mt-2 font-serif text-3xl font-bold text-royal-900 md:text-4xl">Dashboard</h1>
      <p class="mt-2 text-navy-600">Manage everything that appears on the public website.</p>
    </div>

    <div
      v-if="message"
      class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
    >
      {{ message }}
    </div>
    <div
      v-if="error"
      class="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {{ error }}
    </div>

    <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="News Articles" :value="church.news.length" icon="📰" />
      <StatCard label="Calendar Events" :value="church.events.length" icon="📅" />
      <StatCard label="Volunteers" :value="church.volunteers.length" icon="🙌" />
      <StatCard label="Members" :value="church.stats.totalMembers" icon="👥" />
    </div>

    <div
      v-if="isEmpty"
      class="mb-8 overflow-hidden rounded-2xl border border-gold-200 bg-gradient-to-br from-gold-50 to-white p-6"
    >
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-start gap-3">
          <span class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
            <SparklesIcon class="h-5 w-5" />
          </span>
          <div>
            <h2 class="font-serif text-lg font-bold text-royal-900">Start with your existing content</h2>
            <p class="mt-1 text-sm text-navy-600">
              Your Firestore collections are empty. Import the current starter content, then edit it from the
              dashboard.
            </p>
          </div>
        </div>
        <button class="btn-gold flex-shrink-0" :disabled="seeding" @click="seed">
          {{ seeding ? 'Importing…' : 'Import starter content' }}
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <RouterLink
        v-for="link in quickLinks"
        :key="link.name"
        :to="{ name: link.name }"
        class="group admin-panel flex items-center gap-4 transition-all duration-300 ease-luxe hover:-translate-y-1 hover:shadow-luxury"
      >
        <span
          class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal-700 to-royal-950 text-white shadow-luxury transition-transform duration-300 ease-luxe group-hover:scale-105"
        >
          <component :is="link.icon" class="h-6 w-6" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="font-semibold text-royal-900">{{ link.label }}</p>
          <p class="text-sm text-navy-500">{{ link.description }}</p>
        </div>
        <ArrowRightIcon class="h-5 w-5 text-gold-600 transition-transform duration-300 ease-luxe group-hover:translate-x-1" />
      </RouterLink>
    </div>
  </div>
</template>
