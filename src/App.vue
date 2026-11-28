<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import FooterBar from '@/components/FooterBar.vue'
import { useChurchStore } from '@/stores/church'

const church = useChurchStore()
const progress = ref(0)

const onScroll = () => {
  const el = document.documentElement
  const max = el.scrollHeight - el.clientHeight
  progress.value = max > 0 ? (el.scrollTop / max) * 100 : 0
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  church.fetchAll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <div class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
      <div
        class="h-full bg-gradient-to-r from-gold-400 via-gold-200 to-gold-500 shadow-gold transition-[width] duration-150 ease-out"
        :style="{ width: progress + '%' }"
      ></div>
    </div>

    <NavBar />

    <main class="flex-1">
      <RouterView v-slot="{ Component, route }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </RouterView>
    </main>

    <FooterBar />
  </div>
</template>
