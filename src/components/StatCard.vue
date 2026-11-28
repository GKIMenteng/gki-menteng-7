<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  label: String,
  value: [String, Number],
  icon: String,
  trend: String,
})

const root = ref(null)
const display = ref(props.value)
let observer = null
let frame = null

const runCountUp = () => {
  if (typeof props.value !== 'number') {
    display.value = props.value
    return
  }
  const target = props.value
  const duration = 1400
  const start = performance.now()

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    display.value = Math.round(target * eased).toLocaleString()
    if (progress < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  if (typeof props.value !== 'number' || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        display.value = 0
        runCountUp()
        observer.disconnect()
      }
    },
    { threshold: 0.4 },
  )
  if (root.value) observer.observe(root.value)
})

onUnmounted(() => {
  observer?.disconnect()
  if (frame) cancelAnimationFrame(frame)
})

watch(
  () => props.value,
  () => {
    display.value = 0
    runCountUp()
  },
)
</script>

<template>
  <div ref="root" class="card group relative overflow-hidden">
    <div
      class="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-gradient-to-br from-royal-100 to-gold-100 opacity-50 transition-transform duration-700 ease-luxe group-hover:scale-150"
    ></div>
    <span
      class="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 transition-transform duration-500 ease-luxe group-hover:scale-x-100"
    ></span>

    <div class="relative">
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold uppercase tracking-wider text-navy-500">{{ label }}</span>
        <div
          class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-royal-700 to-royal-950 shadow-luxury transition-all duration-500 ease-luxe group-hover:-rotate-6 group-hover:shadow-glow-royal"
        >
          <span class="text-2xl">{{ icon }}</span>
        </div>
      </div>
      <div class="mt-4 flex items-end justify-between">
        <p class="font-serif text-4xl font-bold tabular-nums text-royal-900">{{ display }}</p>
        <span
          v-if="trend"
          class="mb-1 inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600 ring-1 ring-emerald-100"
        >
          <svg class="h-3 w-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
          </svg>
          {{ trend.replace('+', '') }}
        </span>
      </div>
    </div>
  </div>
</template>
