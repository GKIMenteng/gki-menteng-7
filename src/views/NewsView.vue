<script setup>
import { ref, computed } from 'vue'
import { useChurchStore } from '@/stores/church'
import { ArrowRightIcon, DocumentTextIcon, NewspaperIcon } from '@heroicons/vue/24/outline'

const store = useChurchStore()
const selectedCategory = ref('All')
const categories = computed(() => ['All', ...new Set(store.displayNews.map((n) => n.category))])
const filteredNews = computed(() =>
  selectedCategory.value === 'All'
    ? store.displayNews
    : store.displayNews.filter((n) => n.category === selectedCategory.value),
)
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-navy-50 to-white pt-20">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div v-reveal class="relative isolate mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-royal-950 via-royal-900 to-navy-950 px-5 py-12 text-center shadow-luxury sm:px-10 sm:py-16">
        <div class="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full bg-gold-400/15 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-28 -left-8 -z-10 h-64 w-64 rounded-full bg-royal-400/20 blur-3xl"></div>
        <span class="eyebrow text-gold-300">{{ store.displayHome.newsBadge }}</span>
        <h1 class="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">{{ store.displayHome.newsTitle }}</h1>
        <p class="mx-auto mt-4 max-w-2xl text-sm leading-7 text-navy-100 sm:text-base">
          {{ store.displayHome.newsDescription }}
        </p>
      </div>

      <div v-reveal="{ delay: 100 }" class="mb-8 flex gap-2 overflow-x-auto rounded-2xl border border-royal-100/80 bg-white p-3 shadow-card sm:flex-wrap sm:justify-center">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="[
            'min-h-11 flex-shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ease-out',
            selectedCategory === cat
              ? 'scale-105 bg-gradient-to-r from-royal-700 to-royal-900 text-white shadow-luxury'
              : 'border border-royal-100 bg-white text-navy-700 hover:-translate-y-0.5 hover:border-royal-300 hover:text-royal-700',
          ]"
          :aria-pressed="selectedCategory === cat"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <TransitionGroup
        appear
        name="list"
        tag="div"
        class="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <article
          v-for="item in filteredNews"
          :key="item.id"
          class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-royal-100/70 bg-white shadow-card transition-all duration-300 ease-luxe hover:-translate-y-1 hover:border-royal-200 hover:shadow-luxury"
        >
          <div class="relative h-52 overflow-hidden bg-gradient-to-br from-royal-100 to-gold-50">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
            />
            <div v-else class="flex h-full items-center justify-center text-royal-300">
              <NewspaperIcon class="h-14 w-14" />
            </div>
            <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"></div>
            <span
              class="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-royal-900 shadow-sm backdrop-blur-sm"
            >
              {{ item.category }}
            </span>
          </div>
          <div class="flex flex-1 flex-col p-5 sm:p-6">
            <p class="mb-2 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
              {{ new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }}
            </p>
            <h3 class="mb-2 font-serif text-lg font-bold leading-snug text-royal-950 transition-colors duration-300 group-hover:text-royal-700">
              {{ item.title }}
            </h3>
            <p v-if="item.category !== 'Newsletter'" class="line-clamp-3 flex-1 text-sm leading-relaxed text-navy-600">{{ item.excerpt }}</p>
            <a
              v-else-if="item.pdf?.url"
              :href="item.pdf.url"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-royal-50 px-4 py-2 text-sm font-semibold text-royal-800 transition hover:bg-royal-100"
            >
              <DocumentTextIcon class="h-5 w-5" /> Read newsletter PDF
            </a>
            <p v-else class="flex-1 text-sm text-navy-400">Newsletter PDF is not available.</p>
            <div class="mt-5 flex items-center justify-between border-t border-royal-50 pt-4">
              <p class="truncate text-xs font-semibold text-royal-700">By {{ item.author }}</p>
              <ArrowRightIcon class="h-4 w-4 flex-shrink-0 text-gold-600 transition-transform duration-300 ease-luxe group-hover:translate-x-1" />
            </div>
          </div>
        </article>
      </TransitionGroup>

      <div v-if="filteredNews.length === 0" class="py-20 text-center text-navy-500">
        <NewspaperIcon class="mx-auto mb-4 h-12 w-12 text-royal-200" />
        <p class="text-lg">No news in this category yet.</p>
      </div>
    </div>
  </div>
</template>
