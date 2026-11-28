<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { isFirebaseConfigured } from '@/firebase/config'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
  UserIcon,
} from '@heroicons/vue/24/outline'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const isRegister = computed(() => route.name === 'register')
const redirect = computed(() => {
  const value = route.query.redirect
  return typeof value === 'string' && value.startsWith('/') ? value : '/'
})

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const agree = ref(false)
const formError = ref('')

const passwordScore = computed(() => {
  const value = password.value
  let score = 0
  if (value.length >= 6) score++
  if (value.length >= 10) score++
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++
  if (/\d/.test(value)) score++
  if (/[^A-Za-z0-9]/.test(value)) score++
  return Math.min(score, 4)
})

const strengthLabel = computed(() => ['Too short', 'Weak', 'Fair', 'Good', 'Strong'][passwordScore.value])
const strengthColors = ['bg-navy-200', 'bg-red-400', 'bg-amber-400', 'bg-emerald-400', 'bg-emerald-500']

const errorMessage = computed(() => formError.value || auth.error)

watch(isRegister, () => {
  formError.value = ''
  auth.clearError()
  password.value = ''
  confirmPassword.value = ''
})

const handleSubmit = async () => {
  if (auth.loading) return
  formError.value = ''
  auth.clearError()

  if (!email.value.trim()) {
    formError.value = 'Please enter your email address.'
    return
  }
  if (password.value.length < 6) {
    formError.value = 'Password must be at least 6 characters.'
    return
  }
  if (isRegister.value) {
    if (!name.value.trim()) {
      formError.value = 'Please enter your full name.'
      return
    }
    if (password.value !== confirmPassword.value) {
      formError.value = 'Passwords do not match.'
      return
    }
    if (!agree.value) {
      formError.value = 'Please accept the terms to continue.'
      return
    }
  }

  try {
    if (isRegister.value) {
      await auth.register({ name: name.value.trim(), email: email.value.trim(), password: password.value })
    } else {
      await auth.login(email.value.trim(), password.value)
    }
    await router.push(redirect.value)
  } catch {
    // Errors are surfaced through the auth store.
  }
}

const handleGoogle = async () => {
  if (auth.loading) return
  formError.value = ''
  auth.clearError()
  try {
    await auth.loginWithGoogle()
    await router.push(redirect.value)
  } catch {
    // Errors are surfaced through the auth store.
  }
}
</script>

<template>
  <div class="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-navy-50 via-white to-royal-50/40 pt-20">
    <div class="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-royal-300/30 blur-3xl animate-float"></div>
    <div class="pointer-events-none absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-gold-300/30 blur-3xl animate-float-slow"></div>

    <div class="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div
        class="grid w-full overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-luxury backdrop-blur-xl lg:grid-cols-2"
      >
        <!-- Brand panel -->
        <div class="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-royal-950 via-royal-900 to-navy-950 p-10 lg:flex">
          <div class="absolute inset-0 bg-grid opacity-30"></div>
          <div class="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-gold-500/20 blur-3xl animate-float"></div>
          <div class="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-royal-500/30 blur-3xl animate-float-slow"></div>

          <div class="relative">
            <RouterLink to="/" class="group inline-flex items-center space-x-3">
              <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 transition-transform duration-500 ease-luxe group-hover:scale-105">
                <svg class="h-7 w-7 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11 2h2v7h7v2h-7v11h-2V11H4V9h7V2z" />
                </svg>
              </div>
              <div>
                <p class="font-serif text-xl font-bold text-white">GKI Menteng</p>
                <p class="text-[10px] font-medium tracking-luxe text-gold-400">CHURCH DASHBOARD</p>
              </div>
            </RouterLink>

            <h2 class="mt-14 font-serif text-4xl font-bold leading-tight text-white">
              Welcome
              <span class="bg-gradient-to-r from-gold-200 to-gold-500 bg-clip-text text-transparent">home.</span>
            </h2>
            <p class="mt-4 max-w-sm leading-relaxed text-navy-200">
              Sign in to stay connected with our church family — events, announcements, and volunteer ministry, all in
              one place.
            </p>

            <ul class="mt-8 space-y-4">
              <li class="flex items-center gap-3 text-sm text-navy-100">
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/15 ring-1 ring-gold-400/30">
                  <CheckCircleIcon class="h-4 w-4 text-gold-400" />
                </span>
                Personalised event reminders
              </li>
              <li class="flex items-center gap-3 text-sm text-navy-100">
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/15 ring-1 ring-gold-400/30">
                  <CheckCircleIcon class="h-4 w-4 text-gold-400" />
                </span>
                Join volunteer teams in a click
              </li>
              <li class="flex items-center gap-3 text-sm text-navy-100">
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/15 ring-1 ring-gold-400/30">
                  <CheckCircleIcon class="h-4 w-4 text-gold-400" />
                </span>
                Weekly news straight to you
              </li>
            </ul>
          </div>

          <blockquote class="relative mt-10 border-l-2 border-gold-400/60 pl-4 text-sm italic leading-relaxed text-navy-200">
            “Let us consider how we may spur one another on toward love and good deeds.”
            <span class="mt-2 block text-xs not-italic tracking-wider text-gold-400">HEBREWS 10:24</span>
          </blockquote>
        </div>

        <!-- Form panel -->
        <div class="p-7 sm:p-10 lg:p-12">
          <div class="mb-6 flex items-center gap-3 lg:hidden">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 shadow-luxury">
              <svg class="h-6 w-6 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 2h2v7h7v2h-7v11h-2V11H4V9h7V2z" />
              </svg>
            </div>
            <div>
              <p class="font-serif text-lg font-bold leading-tight text-royal-900">GKI Menteng</p>
              <p class="text-[10px] font-medium tracking-luxe text-gold-600">CHURCH DASHBOARD</p>
            </div>
          </div>

          <div class="mb-6">
            <span class="eyebrow">{{ isRegister ? 'Join Us' : 'Welcome Back' }}</span>
            <h1 class="mt-2 font-serif text-3xl font-bold text-royal-900">
              {{ isRegister ? 'Create your account' : 'Sign in to continue' }}
            </h1>
            <p class="mt-2 text-sm text-navy-600">
              {{
                isRegister
                  ? 'Become part of our church family in just a few steps.'
                  : 'Enter your details to access your GKI Menteng dashboard.'
              }}
            </p>
          </div>

          <!-- Tabs -->
          <div class="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-royal-50/80 p-1">
            <RouterLink
              :to="{ name: 'login', query: route.query }"
              class="rounded-lg py-2 text-center text-sm font-semibold transition-all duration-300 ease-luxe"
              :class="!isRegister ? 'bg-white text-royal-900 shadow-soft' : 'text-navy-500 hover:text-royal-700'"
            >
              Sign In
            </RouterLink>
            <RouterLink
              :to="{ name: 'register', query: route.query }"
              class="rounded-lg py-2 text-center text-sm font-semibold transition-all duration-300 ease-luxe"
              :class="isRegister ? 'bg-white text-royal-900 shadow-soft' : 'text-navy-500 hover:text-royal-700'"
            >
              Register
            </RouterLink>
          </div>

          <div
            v-if="!isFirebaseConfigured"
            class="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
          >
            <ExclamationTriangleIcon class="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>
              Firebase isn't configured. Copy <code class="font-semibold">.env.example</code> to
              <code class="font-semibold">.env</code>, add your Firebase keys, then restart the dev server.
            </span>
          </div>

          <transition
            enter-active-class="transition duration-300 ease-luxe"
            enter-from-class="opacity-0 -translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
          >
            <div
              v-if="errorMessage"
              class="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <ExclamationTriangleIcon class="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>{{ errorMessage }}</span>
            </div>
          </transition>

          <!-- Google -->
          <button
            type="button"
            class="group flex w-full items-center justify-center gap-3 rounded-xl border border-royal-100 bg-white px-4 py-3 text-sm font-semibold text-navy-800 shadow-soft transition-all duration-300 ease-luxe hover:-translate-y-0.5 hover:border-royal-200 hover:shadow-luxury disabled:cursor-not-allowed disabled:opacity-60"
            :disabled="auth.loading"
            @click="handleGoogle"
          >
            <svg class="h-5 w-5" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
              <path fill="#4CAF50" d="M24 44c5.4 0 10.3-2.1 14-5.4l-6.5-5.5c-2 1.5-4.6 2.4-7.5 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4.1 5.7l6.5 5.5C41.4 35.6 44 30.3 44 24c0-1.3-.1-2.4-.4-3.5z" />
            </svg>
            Continue with Google
          </button>

          <div class="my-6 flex items-center gap-3">
            <span class="h-px flex-1 bg-royal-100"></span>
            <span class="text-xs font-medium uppercase tracking-wider text-navy-400">or with email</span>
            <span class="h-px flex-1 bg-royal-100"></span>
          </div>

          <form class="space-y-4" novalidate @submit.prevent="handleSubmit">
            <div v-if="isRegister">
              <label for="name" class="mb-1.5 block text-sm font-medium text-navy-700">Full name</label>
              <div class="relative">
                <UserIcon class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
                <input
                  id="name"
                  v-model="name"
                  type="text"
                  autocomplete="name"
                  placeholder="e.g. Maria Santoso"
                  class="w-full rounded-xl border border-royal-100 bg-white py-3 pl-12 pr-4 text-navy-800 placeholder-navy-400 transition-all duration-300 ease-luxe focus:border-transparent focus:ring-2 focus:ring-royal-400"
                />
              </div>
            </div>

            <div>
              <label for="email" class="mb-1.5 block text-sm font-medium text-navy-700">Email address</label>
              <div class="relative">
                <EnvelopeIcon class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
                <input
                  id="email"
                  v-model="email"
                  type="email"
                  autocomplete="email"
                  placeholder="you@example.com"
                  class="w-full rounded-xl border border-royal-100 bg-white py-3 pl-12 pr-4 text-navy-800 placeholder-navy-400 transition-all duration-300 ease-luxe focus:border-transparent focus:ring-2 focus:ring-royal-400"
                />
              </div>
            </div>

            <div>
              <label for="password" class="mb-1.5 block text-sm font-medium text-navy-700">Password</label>
              <div class="relative">
                <LockClosedIcon class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
                <input
                  id="password"
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  :autocomplete="isRegister ? 'new-password' : 'current-password'"
                  placeholder="At least 6 characters"
                  class="w-full rounded-xl border border-royal-100 bg-white py-3 pl-12 pr-12 text-navy-800 placeholder-navy-400 transition-all duration-300 ease-luxe focus:border-transparent focus:ring-2 focus:ring-royal-400"
                />
                <button
                  type="button"
                  class="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-navy-400 transition-colors hover:text-royal-700"
                  :aria-label="showPassword ? 'Hide password' : 'Show password'"
                  @click="showPassword = !showPassword"
                >
                  <EyeSlashIcon v-if="showPassword" class="h-5 w-5" />
                  <EyeIcon v-else class="h-5 w-5" />
                </button>
              </div>

              <div v-if="isRegister && password" class="mt-2">
                <div class="flex gap-1">
                  <span
                    v-for="bar in 4"
                    :key="bar"
                    class="h-1 flex-1 rounded-full transition-colors duration-300"
                    :class="bar <= passwordScore ? strengthColors[passwordScore] : 'bg-navy-100'"
                  ></span>
                </div>
                <p class="mt-1 text-xs text-navy-500">Password strength: {{ strengthLabel }}</p>
              </div>
            </div>

            <div v-if="isRegister">
              <label for="confirmPassword" class="mb-1.5 block text-sm font-medium text-navy-700">Confirm password</label>
              <div class="relative">
                <LockClosedIcon class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
                <input
                  id="confirmPassword"
                  v-model="confirmPassword"
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="Re-enter your password"
                  class="w-full rounded-xl border border-royal-100 bg-white py-3 pl-12 pr-4 text-navy-800 placeholder-navy-400 transition-all duration-300 ease-luxe focus:border-transparent focus:ring-2 focus:ring-royal-400"
                />
              </div>
            </div>

            <div v-if="isRegister" class="flex items-start gap-2.5">
              <input
                id="agree"
                v-model="agree"
                type="checkbox"
                class="mt-0.5 h-4 w-4 rounded border-royal-200 text-royal-700 accent-royal-700 focus:ring-royal-400"
              />
              <label for="agree" class="text-xs leading-relaxed text-navy-600">
                I agree to the church's community guidelines and consent to receive occasional updates.
              </label>
            </div>

            <button type="submit" class="btn-gold group w-full !py-3.5" :disabled="auth.loading">
              <svg
                v-if="auth.loading"
                class="h-4 w-4 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.4 0 0 5.4 0 12h4z"></path>
              </svg>
              <span>{{ auth.loading ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in' }}</span>
              <ArrowRightIcon
                v-if="!auth.loading"
                class="h-4 w-4 transition-transform duration-300 ease-luxe group-hover:translate-x-1"
              />
            </button>
          </form>

          <p class="mt-6 text-center text-sm text-navy-600">
            {{ isRegister ? 'Already have an account?' : 'New to GKI Menteng?' }}
            <RouterLink
              :to="{ name: isRegister ? 'login' : 'register', query: route.query }"
              class="font-semibold text-royal-700 transition-colors hover:text-royal-900"
            >
              {{ isRegister ? 'Sign in' : 'Create an account' }}
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
