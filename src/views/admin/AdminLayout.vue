<script setup>
import { onMounted } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import {
  ArrowTopRightOnSquareIcon,
  CalendarDaysIcon,
  HomeIcon,
  NewspaperIcon,
  Squares2X2Icon,
  UserGroupIcon,
} from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth'
import { useChurchStore } from '@/stores/church'

const auth = useAuthStore()
const church = useChurchStore()

const navigation = [
  { name: 'admin', label: 'Overview', icon: Squares2X2Icon },
  { name: 'admin-home', label: 'Home Content', icon: HomeIcon },
  { name: 'admin-news', label: 'News', icon: NewspaperIcon },
  { name: 'admin-calendar', label: 'Calendar', icon: CalendarDaysIcon },
  { name: 'admin-volunteers', label: 'Volunteers', icon: UserGroupIcon },
]

onMounted(() => church.fetchAll())
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-navy-50 to-white pt-20">
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div
        v-if="church.error"
        class="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
      >
        <span class="font-semibold">Firestore error:</span>
        <span>{{ church.error }}</span>
      </div>

      <div class="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside>
          <div class="admin-panel lg:sticky lg:top-24">
            <div class="mb-4 flex items-center gap-3 border-b border-royal-50 pb-4">
              <img
                v-if="auth.user?.photoURL"
                :src="auth.user.photoURL"
                alt=""
                class="h-11 w-11 rounded-full object-cover ring-2 ring-royal-100"
              />
              <span
                v-else
                class="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 text-sm font-semibold text-white"
              >
                {{ auth.initials }}
              </span>
              <div class="min-w-0">
                <p class="truncate font-serif text-base font-bold text-royal-900">{{ auth.displayName }}</p>
                <p class="text-[10px] font-semibold uppercase tracking-wider text-gold-600">Administrator</p>
              </div>
            </div>

            <nav class="flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
              <RouterLink
                v-for="item in navigation"
                :key="item.name"
                :to="{ name: item.name }"
                class="flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-navy-700 transition-all duration-300 ease-luxe hover:bg-royal-50 hover:text-royal-700"
                exact-active-class="!bg-royal-700 !text-white shadow-luxury"
              >
                <component :is="item.icon" class="h-4 w-4" />
                {{ item.label }}
              </RouterLink>
            </nav>

            <div class="mt-4 border-t border-royal-50 pt-4">
              <RouterLink
                to="/"
                class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-navy-500 transition-colors hover:bg-royal-50 hover:text-royal-700"
              >
                <ArrowTopRightOnSquareIcon class="h-4 w-4" />
                View public site
              </RouterLink>
            </div>
          </div>
        </aside>

        <section class="min-w-0">
          <RouterView v-slot="{ Component, route }">
            <transition name="page" mode="out-in">
              <component :is="Component" :key="route.path" />
            </transition>
          </RouterView>
        </section>
      </div>
    </div>
  </div>
</template>
