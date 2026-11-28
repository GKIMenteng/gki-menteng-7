<script setup>
import { useChurchStore } from '@/stores/church'

const store = useChurchStore()

const values = [
  {
    icon: '🙏',
    title: 'Worship',
    text: 'We gather to glorify God through heartfelt worship, prayer, and the proclamation of His Word.',
  },
  {
    icon: '🤝',
    title: 'Community',
    text: 'We believe in doing life together — supporting, encouraging, and growing as a family of faith.',
  },
  {
    icon: '🌍',
    title: 'Service',
    text: 'We reach out to our city and world with compassion, meeting needs and sharing Christ\u2019s love.',
  },
]
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-navy-50 to-white pt-20">
    <!-- Hero -->
    <section class="relative isolate overflow-hidden bg-gradient-to-br from-royal-950 via-royal-900 to-navy-950">
      <div class="absolute inset-0 -z-10 bg-grid opacity-30"></div>
      <div class="pointer-events-none absolute -right-16 top-0 -z-10 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl animate-float"></div>
      <div class="pointer-events-none absolute -left-16 bottom-0 -z-10 h-72 w-72 rounded-full bg-royal-500/30 blur-3xl animate-float-slow"></div>
      <div class="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <span v-reveal class="eyebrow !text-gold-400">About Us</span>
        <h1 v-reveal="{ delay: 100 }" class="mt-3 font-serif text-4xl font-bold text-white md:text-6xl">
          Our Story
        </h1>
        <p v-reveal="{ delay: 200 }" class="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-navy-100">
          GKI Menteng has been a beacon of faith in the heart of Jakarta since 1950. We are a community bound by love,
          committed to worship, fellowship, and service.
        </p>
      </div>
    </section>

    <!-- Mission & Values -->
    <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div
          v-for="(value, idx) in values"
          :key="value.title"
          v-reveal="{ delay: idx * 110 }"
          class="card group text-center"
        >
          <div
            class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-700 to-royal-950 shadow-luxury transition-all duration-500 ease-luxe group-hover:-rotate-6 group-hover:scale-105 group-hover:shadow-glow-royal"
          >
            <span class="text-3xl">{{ value.icon }}</span>
          </div>
          <h3 class="mb-3 font-serif text-xl font-bold text-royal-900">{{ value.title }}</h3>
          <p class="text-sm leading-relaxed text-navy-600">{{ value.text }}</p>
        </div>
      </div>
    </section>

    <!-- History + Info -->
    <section class="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div v-reveal>
          <span class="eyebrow">Since 1950</span>
          <h2 class="mt-2 mb-6 font-serif text-3xl font-bold text-royal-900 md:text-4xl">A Heritage of Faith</h2>
          <div class="space-y-4 leading-relaxed text-navy-700">
            <p>
              Founded as part of the Gereja Kristen Indonesia (GKI) synod, our congregation has grown from a small
              gathering to a vibrant church family of over 800 members.
            </p>
            <p>
              Over the decades, we've witnessed countless lives transformed by the gospel. Our historic sanctuary
              in Menteng remains a landmark of worship, while our ministries have expanded to serve the broader
              Jakarta community.
            </p>
            <p>
              Today, we are committed to being a church that is deeply rooted in Scripture, warmly connected in
              community, and actively engaged in mission.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div v-reveal="{ delay: 0 }" class="card group text-center">
            <p class="font-serif text-4xl font-bold text-royal-900 transition-transform duration-500 ease-luxe group-hover:scale-110">
              {{ store.stats.totalMembers }}+
            </p>
            <p class="mt-2 text-xs uppercase tracking-wider text-navy-500">Members</p>
          </div>
          <div v-reveal="{ delay: 90 }" class="card group text-center">
            <p class="font-serif text-4xl font-bold text-royal-900 transition-transform duration-500 ease-luxe group-hover:scale-110">
              75
            </p>
            <p class="mt-2 text-xs uppercase tracking-wider text-navy-500">Years of Ministry</p>
          </div>
          <div v-reveal="{ delay: 180 }" class="card group text-center">
            <p class="font-serif text-4xl font-bold text-royal-900 transition-transform duration-500 ease-luxe group-hover:scale-110">
              {{ store.stats.activeVolunteers }}
            </p>
            <p class="mt-2 text-xs uppercase tracking-wider text-navy-500">Active Volunteers</p>
          </div>
          <div v-reveal="{ delay: 270 }" class="card group text-center">
            <p class="font-serif text-4xl font-bold text-royal-900 transition-transform duration-500 ease-luxe group-hover:scale-110">
              12
            </p>
            <p class="mt-2 text-xs uppercase tracking-wider text-navy-500">Ministries</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Visit info -->
    <section class="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div
        v-reveal
        class="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-royal-900 to-navy-950 p-10 text-center text-white md:p-12"
      >
        <div class="absolute inset-0 -z-10 bg-grid opacity-30"></div>
        <div class="pointer-events-none absolute -left-10 top-0 -z-10 h-48 w-48 rounded-full bg-gold-500/20 blur-3xl animate-float"></div>
        <div class="pointer-events-none absolute -bottom-12 right-0 -z-10 h-56 w-56 rounded-full bg-royal-500/30 blur-3xl animate-float-slow"></div>
        <h2 class="mb-4 font-serif text-3xl font-bold md:text-4xl">Visit Us This Sunday</h2>
        <p class="mb-6 text-navy-100">
          Services at 07:00, 09:00, and 17:00 · Jl. Wahid Hasyim No. 88, Menteng, Jakarta
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <RouterLink to="/calendar" class="btn-gold">See Service Times</RouterLink>
          <RouterLink to="/news" class="btn-ghost">Latest Announcements</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
