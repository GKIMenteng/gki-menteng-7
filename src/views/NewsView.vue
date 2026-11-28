<script setup>
import { ref, computed } from 'vue'
import { useChurchStore } from '@/stores/church'
import { ArrowRightIcon, NewspaperIcon } from '@heroicons/vue/24/outline'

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
      <div v-reveal class="mb-12 text-center">
        <span class="eyebrow">{{ store.displayHome.newsBadge }}</span>
        <h1 class="mt-2 font-serif text-4xl font-bold text-royal-900 md:text-5xl">{{ store.displayHome.newsTitle }}</h1>
        <p class="mx-auto mt-4 max-w-2xl text-navy-600">
          {{ store.displayHome.newsDescription }}
        </p>
      </div>

      <div v-reveal="{ delay: 100 }" class="mb-10 flex flex-wrap justify-center gap-3">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="[
            'rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ease-luxe',
            selectedCategory === cat
              ? 'scale-105 bg-gradient-to-r from-royal-700 to-royal-900 text-white shadow-luxury'
              : 'border border-royal-100 bg-white text-navy-700 hover:-translate-y-0.5 hover:border-royal-300 hover:text-royal-700',
          ]"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <TransitionGroup
        appear
        name="list"
        tag="div"
        class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        <article
          v-for="item in filteredNews"
          :key="item.id"
          class="group relative overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:shadow-luxury"
        >
          <div class="relative h-52 overflow-hidden">
            <img
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-70"></div>
            <span
              class="absolute left-4 top-4 rounded-full bg-gold-400/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-900 shadow-gold backdrop-blur-sm"
            >
              {{ item.category }}
            </span>
          </div>
          <div class="p-6">
            <p class="mb-2 text-xs uppercase tracking-wider text-navy-500">
              {{ new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }}
            </p>
            <h3 class="mb-2 font-serif text-lg font-bold leading-snug text-royal-900 transition-colors duration-300 group-hover:text-royal-700">
              {{ item.title }}
            </h3>
            <p class="line-clamp-3 text-sm leading-relaxed text-navy-600">{{ item.excerpt }}</p>
            <div class="mt-4 flex items-center justify-between">
              <p class="text-xs font-medium text-royal-700">By {{ item.author }}</p>
              <ArrowRightIcon class="h-4 w-4 text-gold-600 transition-transform duration-300 ease-luxe group-hover:translate-x-1" />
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
