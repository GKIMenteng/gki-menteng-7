<script setup>
import { onMounted, onUnmounted, watch } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  size: { type: String, default: 'max-w-lg' },
})

const emit = defineEmits(['close'])

const onKeydown = (event) => {
  if (event.key === 'Escape' && props.open) emit('close')
}

watch(
  () => props.open,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  },
)

onMounted(() => document.addEventListener('keydown', onKeydown))

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <transition
      enter-active-class="transition duration-300 ease-luxe"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-navy-950/60 p-4 backdrop-blur-sm sm:items-center"
        @click.self="emit('close')"
      >
        <div
          class="w-full rounded-2xl bg-white shadow-luxury transition-transform duration-300 ease-luxe"
          :class="size"
        >
          <div class="flex items-start justify-between gap-3 border-b border-royal-50 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
            <div>
              <h2 class="font-serif text-lg font-bold text-royal-900 sm:text-xl">{{ title }}</h2>
              <p v-if="subtitle" class="mt-1 text-sm text-navy-500">{{ subtitle }}</p>
            </div>
            <button
              type="button"
              class="rounded-lg p-1.5 text-navy-400 transition-colors hover:bg-royal-50 hover:text-royal-700"
              aria-label="Close"
              @click="emit('close')"
            >
              <XMarkIcon class="h-5 w-5" />
            </button>
          </div>
          <div class="max-h-[85vh] overflow-y-auto px-4 py-4 sm:max-h-[75vh] sm:px-6 sm:py-5">
            <slot />
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>
