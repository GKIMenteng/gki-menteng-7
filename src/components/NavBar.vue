<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  ChevronDownIcon,
  Squares2X2Icon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const isOpen = ref(false)
const scrolled = ref(false)
const userMenuOpen = ref(false)
const userMenuRef = ref(null)

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'News', path: '/news' },
  { name: 'Calendar', path: '/calendar' },
  { name: 'Volunteers', path: '/volunteers' },
  { name: 'About', path: '/about' },
]

const onScroll = () => {
  scrolled.value = window.scrollY > 12
}

const onDocumentClick = (event) => {
  if (userMenuRef.value && !userMenuRef.value.contains(event.target)) {
    userMenuOpen.value = false
  }
}

const handleLogout = async () => {
  userMenuOpen.value = false
  isOpen.value = false
  await auth.logout()
  router.push('/')
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('click', onDocumentClick)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('click', onDocumentClick)
})
</script>

<template>
  <nav
    class="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-500 ease-luxe"
    :class="scrolled ? 'border-royal-100/70 bg-white/85 shadow-soft' : 'border-transparent bg-white/40'"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="flex items-center justify-between transition-all duration-500 ease-luxe"
        :class="scrolled ? 'h-16' : 'h-20'"
      >
        <RouterLink to="/" class="group flex items-center space-x-3">
          <div
            class="relative flex items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 shadow-luxury transition-all duration-500 ease-luxe group-hover:scale-105 group-hover:shadow-glow-royal"
            :class="scrolled ? 'h-10 w-10' : 'h-12 w-12'"
          >
            <span class="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20"></span>
            <svg
              class="text-gold-400 transition-all duration-500"
              :class="scrolled ? 'h-6 w-6' : 'h-7 w-7'"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M11 2h2v7h7v2h-7v11h-2V11H4V9h7V2z" />
            </svg>
          </div>
          <div class="hidden sm:block">
            <h1 class="font-serif text-xl font-bold leading-tight text-royal-900">GKI Menteng</h1>
            <p class="text-[10px] font-medium tracking-luxe text-gold-600">CHURCH DASHBOARD</p>
          </div>
        </RouterLink>

        <div class="hidden items-center gap-2 lg:flex">
          <div class="flex items-center space-x-1">
            <RouterLink
              v-for="item in navigation"
              :key="item.name"
              v-slot="{ href, navigate, isActive }"
              :to="item.path"
              custom
            >
              <a
                :href="href"
                class="group relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ease-luxe"
                :class="
                  isActive
                    ? 'bg-royal-50/80 text-royal-900'
                    : 'text-navy-700 hover:bg-royal-50/60 hover:text-royal-700'
                "
                @click="navigate"
              >
                {{ item.name }}
                <span
                  class="absolute inset-x-4 -bottom-px h-0.5 origin-left rounded-full bg-gradient-to-r from-gold-400 to-gold-600 transition-transform duration-300 ease-luxe"
                  :class="isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
                ></span>
              </a>
            </RouterLink>
          </div>

          <span class="mx-1 h-6 w-px bg-royal-100"></span>

          <div v-if="auth.isAuthenticated" ref="userMenuRef" class="relative">
            <button
              type="button"
              :aria-expanded="userMenuOpen"
              aria-label="Open account menu"
              class="flex items-center gap-2 rounded-full border border-royal-100 bg-white/70 py-1 pl-1 pr-2 transition-all duration-300 ease-luxe hover:border-royal-200 hover:bg-white"
              @click="userMenuOpen = !userMenuOpen"
            >
              <img
                v-if="auth.user?.photoURL"
                :src="auth.user.photoURL"
                alt=""
                class="h-8 w-8 rounded-full object-cover"
              />
              <span
                v-else
                class="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 text-xs font-semibold text-white"
              >
                {{ auth.initials }}
              </span>
              <span class="max-w-[110px] truncate text-sm font-medium text-navy-700">{{ auth.displayName }}</span>
              <ChevronDownIcon
                class="h-4 w-4 text-navy-400 transition-transform duration-300"
                :class="{ 'rotate-180': userMenuOpen }"
              />
            </button>

            <transition
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="opacity-0 -translate-y-2 scale-95"
              enter-to-class="opacity-100 translate-y-0 scale-100"
              leave-active-class="transition duration-150 ease-in"
              leave-from-class="opacity-100 translate-y-0 scale-100"
              leave-to-class="opacity-0 -translate-y-2 scale-95"
            >
              <div
                v-if="userMenuOpen"
                class="absolute right-0 mt-2 w-60 origin-top-right overflow-hidden rounded-2xl border border-royal-100 bg-white p-2 shadow-luxury"
              >
                <div class="rounded-xl bg-royal-50/70 px-3 py-2">
                  <p class="truncate text-sm font-semibold text-royal-900">{{ auth.displayName }}</p>
                  <p class="truncate text-xs text-navy-500">{{ auth.user?.email }}</p>
                  <span
                    v-if="auth.profile?.role"
                    class="mt-1 inline-flex rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-700"
                  >
                    {{ auth.profile.role }}
                  </span>
                </div>
                <RouterLink
                  v-if="auth.isAdmin"
                  to="/admin"
                  class="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-navy-700 transition-colors duration-200 hover:bg-royal-50 hover:text-royal-700"
                  @click="userMenuOpen = false"
                >
                  <Squares2X2Icon class="h-4 w-4" />
                  Admin dashboard
                </RouterLink>
                <button
                  class="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-navy-700 transition-colors duration-200 hover:bg-royal-50 hover:text-royal-700"
                  @click="handleLogout"
                >
                  <ArrowRightOnRectangleIcon class="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </transition>
          </div>

          <div v-else class="flex items-center gap-2">
            <RouterLink
              to="/login"
              class="rounded-full px-4 py-2 text-sm font-medium text-navy-700 transition-colors duration-300 hover:bg-royal-50 hover:text-royal-700"
            >
              Sign in
            </RouterLink>
            <RouterLink to="/register" class="btn-gold !px-5 !py-2 text-sm">Get started</RouterLink>
          </div>
        </div>

        <button
          type="button"
          :aria-expanded="isOpen"
          aria-controls="mobile-navigation"
          :aria-label="isOpen ? 'Close navigation menu' : 'Open navigation menu'"
          class="rounded-lg p-2 text-royal-700 transition-colors duration-300 hover:bg-royal-50 lg:hidden"
          @click="isOpen = !isOpen"
        >
          <XMarkIcon v-if="isOpen" class="h-6 w-6" />
          <Bars3Icon v-else class="h-6 w-6" />
        </button>
      </div>

      <transition
        enter-active-class="transition duration-300 ease-luxe"
        enter-from-class="opacity-0 -translate-y-3"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-3"
      >
        <div v-if="isOpen" id="mobile-navigation" class="space-y-1 border-t border-royal-100/70 py-4 lg:hidden">
          <RouterLink
            v-for="item in navigation"
            :key="item.name"
            :to="item.path"
            class="block rounded-lg px-4 py-3 text-sm font-medium text-navy-700 transition-colors duration-200 hover:bg-royal-50 hover:text-royal-700"
            active-class="!bg-royal-700 !text-white shadow-luxury"
            @click="isOpen = false"
          >
            {{ item.name }}
          </RouterLink>

          <div class="mt-2 border-t border-royal-100/70 pt-3">
            <template v-if="auth.isAuthenticated">
              <div class="flex items-center gap-3 px-4 py-2">
                <img
                  v-if="auth.user?.photoURL"
                  :src="auth.user.photoURL"
                  alt=""
                  class="h-9 w-9 rounded-full object-cover"
                />
                <span
                  v-else
                  class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 text-xs font-semibold text-white"
                >
                  {{ auth.initials }}
                </span>
                <div class="min-w-0">
                  <p class="truncate text-sm font-semibold text-royal-900">{{ auth.displayName }}</p>
                  <p class="truncate text-xs text-navy-500">{{ auth.user?.email }}</p>
                </div>
              </div>
              <RouterLink
                v-if="auth.isAdmin"
                to="/admin"
                class="flex w-full items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-navy-700 transition-colors duration-200 hover:bg-royal-50 hover:text-royal-700"
                @click="isOpen = false"
              >
                <Squares2X2Icon class="h-4 w-4" />
                Admin dashboard
              </RouterLink>
              <button
                class="flex w-full items-center gap-2 rounded-lg px-4 py-3 text-left text-sm font-medium text-navy-700 transition-colors duration-200 hover:bg-royal-50 hover:text-royal-700"
                @click="handleLogout"
              >
                <ArrowRightOnRectangleIcon class="h-4 w-4" />
                Sign out
              </button>
            </template>
            <template v-else>
              <RouterLink
                to="/login"
                class="block rounded-lg px-4 py-3 text-sm font-medium text-navy-700 transition-colors duration-200 hover:bg-royal-50 hover:text-royal-700"
                @click="isOpen = false"
              >
                Sign in
              </RouterLink>
              <RouterLink to="/register" class="btn-gold mt-1 w-full text-sm" @click="isOpen = false">
                Get started
              </RouterLink>
            </template>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>
