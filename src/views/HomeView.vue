<script setup>
import { useChurchStore } from '@/stores/church'
import StatCard from '@/components/StatCard.vue'
import { ArrowRightIcon, ChevronDownIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'

const store = useChurchStore()
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-navy-50 via-white to-royal-50/30 pt-20">
    <!-- Hero -->
    <section class="relative isolate overflow-hidden">
      <div class="absolute inset-0 -z-10 bg-gradient-to-br from-royal-950 via-royal-900 to-navy-950"></div>
      <div class="absolute inset-0 -z-10 bg-grid opacity-40"></div>
      <div class="absolute inset-0 -z-10 bg-radial-fade"></div>
      <div class="pointer-events-none absolute -left-24 top-8 -z-10 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl animate-float"></div>
      <div class="pointer-events-none absolute -right-10 -top-24 -z-10 h-96 w-96 rounded-full bg-royal-500/30 blur-3xl animate-float-slow"></div>
      <div class="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl animate-aurora"></div>

      <div class="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div class="max-w-3xl">
          <div
            v-reveal
            class="mb-6 inline-flex items-center space-x-2 rounded-full border border-gold-400/30 bg-gold-500/15 px-4 py-2 backdrop-blur-sm"
          >
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-gold-400"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-gold-400"></span>
            </span>
            <span class="text-sm font-medium text-gold-200">{{ store.displayHome.heroBadge }}</span>
          </div>

          <h1
            v-reveal="{ delay: 100 }"
            class="mb-6 font-serif text-4xl font-bold leading-tight text-white md:text-6xl"
          >
            {{ store.displayHome.heroTitle }}
            <span class="bg-[length:200%_auto] bg-gradient-to-r from-gold-200 via-gold-400 to-gold-200 bg-clip-text text-transparent animate-gradient-x">
              {{ store.displayHome.heroHighlight }}
            </span>,
            <br />{{ store.displayHome.heroTitleEnd }}
          </h1>

          <p
            v-reveal="{ delay: 200 }"
            class="mb-8 max-w-2xl text-lg leading-relaxed text-navy-100 md:text-xl"
          >
            {{ store.displayHome.heroSubtitle }}
          </p>

          <div v-reveal="{ delay: 300 }" class="flex flex-wrap gap-4">
            <RouterLink to="/calendar" class="btn-gold group">
              {{ store.displayHome.eventsButton }}
              <ArrowRightIcon class="h-4 w-4 transition-transform duration-300 ease-luxe group-hover:translate-x-1" />
            </RouterLink>
            <RouterLink to="/about" class="btn-ghost">{{ store.displayHome.aboutButton }}</RouterLink>
          </div>
        </div>
      </div>

      <div class="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-white/50 sm:flex">
        <span class="mb-1 text-[10px] uppercase tracking-luxe">Scroll</span>
        <ChevronDownIcon class="h-5 w-5 animate-bounce-y" />
      </div>
    </section>

    <!-- Stats -->
    <section class="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          v-for="(stat, idx) in [
            { label: 'Total Members', value: store.stats.totalMembers, icon: '👥', trend: '+5.2%' },
            { label: 'Active Volunteers', value: store.stats.activeVolunteers, icon: '🙌' },
            { label: 'Upcoming Events', value: store.stats.upcomingEvents, icon: '📅' },
            { label: 'Weekly Attendance', value: store.stats.weeklyAttendance, icon: '⛪', trend: '+2.1%' },
          ]"
          :key="stat.label"
          v-reveal="{ delay: idx * 90 }"
          :label="stat.label"
          :value="stat.value"
          :icon="stat.icon"
          :trend="stat.trend"
        />
      </div>
    </section>

    <!-- Featured News -->
    <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div v-reveal class="mb-10 flex items-end justify-between">
        <div>
          <span class="eyebrow">{{ store.displayHome.featuredBadge }}</span>
          <h2 class="section-title mt-2">{{ store.displayHome.featuredTitle }}</h2>
        </div>
        <RouterLink to="/news" class="link-arrow hidden md:inline-flex">
          {{ store.displayHome.featuredLink }} <ArrowRightIcon class="h-4 w-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
        <article
          v-for="(item, idx) in store.featuredNews"
          :key="item.id"
          v-reveal="{ delay: idx * 120 }"
          class="group relative overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:shadow-luxury"
        >
          <div class="relative h-64 overflow-hidden">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-900/10 to-transparent opacity-80"></div>
            <span
              class="absolute left-4 top-4 rounded-full bg-gold-400/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-900 shadow-gold backdrop-blur-sm"
            >
              {{ item.category }}
            </span>
          </div>
          <div class="p-6">
            <p class="mb-2 text-sm text-navy-500">
              {{ new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }}
              · {{ item.author }}
            </p>
            <h3 class="mb-3 font-serif text-xl font-bold text-royal-900 transition-colors duration-300 group-hover:text-royal-700">
              {{ item.title }}
            </h3>
            <p v-if="item.category !== 'Newsletter'" class="line-clamp-2 text-sm leading-relaxed text-navy-600">{{ item.excerpt }}</p>
            <a
              v-else-if="item.pdf?.url"
              :href="item.pdf.url"
              target="_blank"
              rel="noopener noreferrer"
              class="link-arrow mt-4 inline-flex text-sm"
            >
              <DocumentTextIcon class="h-4 w-4" /> Read newsletter PDF
            </a>
            <span v-else class="mt-4 inline-flex text-sm text-navy-400">Newsletter PDF is not available.</span>
            <span v-if="item.category !== 'Newsletter'" class="link-arrow mt-4 inline-flex text-sm">
              Read story <ArrowRightIcon class="h-4 w-4" />
            </span>
          </div>
        </article>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div
        v-reveal
        class="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-royal-900 via-royal-800 to-navy-950 p-12 text-center md:p-16"
      >
        <div class="absolute inset-0 -z-10 bg-grid opacity-30"></div>
        <div class="pointer-events-none absolute -left-10 top-0 -z-10 h-56 w-56 rounded-full bg-gold-500/20 blur-3xl animate-float"></div>
        <div class="pointer-events-none absolute -bottom-16 right-0 -z-10 h-64 w-64 rounded-full bg-royal-500/30 blur-3xl animate-float-slow"></div>
        <div class="relative">
          <h2 class="mb-4 font-serif text-3xl font-bold text-white md:text-4xl">{{ store.displayHome.ctaTitle }}</h2>
          <p class="mx-auto mb-8 max-w-2xl text-lg text-navy-100">
            {{ store.displayHome.ctaText }}
          </p>
          <RouterLink to="/volunteers" class="btn-gold group">
            {{ store.displayHome.volunteerButton }}
            <ArrowRightIcon class="h-4 w-4 transition-transform duration-300 ease-luxe group-hover:translate-x-1" />
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
