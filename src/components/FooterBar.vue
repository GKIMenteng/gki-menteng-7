<script setup>
import { ref } from 'vue'

const year = new Date().getFullYear()
const email = ref('')
const subscribed = ref(false)

const subscribe = () => {
  if (!email.value) return
  subscribed.value = true
  email.value = ''
  setTimeout(() => (subscribed.value = false), 3500)
}

const socials = [
  {
    name: 'Facebook',
    path: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z',
  },
  {
    name: 'Instagram',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4-1.24-.06-1.59-.07-4.74-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 1.8a3.18 3.18 0 1 0 0 6.36 3.18 3.18 0 0 0 0-6.36Zm5.17-3.2a1.16 1.16 0 1 1 0 2.33 1.16 1.16 0 0 1 0-2.33Z',
  },
  {
    name: 'YouTube',
    path: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12c0 1.95.17 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.33-1.9.5-3.85.5-5.8s-.17-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z',
  },
]
</script>

<template>
  <footer class="relative mt-20 overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-royal-950 text-white">
    <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent"></div>
    <div class="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-royal-600/20 blur-3xl animate-float-slow"></div>
    <div class="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl animate-float"></div>

    <div class="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="mb-4 flex items-center space-x-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 ring-1 ring-gold-400/30">
              <svg class="h-6 w-6 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 2h2v7h7v2h-7v11h-2V11H4V9h7V2z" />
              </svg>
            </div>
            <h3 class="font-serif text-xl font-bold">GKI Menteng</h3>
          </div>
          <p class="text-sm leading-relaxed text-navy-200">
            A community of faith, hope, and love in the heart of Jakarta. Serving God and community since 1950.
          </p>
          <div class="mt-5 flex space-x-2">
            <a
              v-for="social in socials"
              :key="social.name"
              href="#"
              :aria-label="social.name"
              class="group flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-navy-200 ring-1 ring-white/10 transition-all duration-300 ease-luxe hover:-translate-y-0.5 hover:bg-gold-500/20 hover:text-gold-300 hover:ring-gold-400/40"
            >
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path :d="social.path" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 class="mb-4 font-serif text-lg font-semibold text-gold-400">Quick Links</h4>
          <ul class="space-y-2.5 text-sm text-navy-200">
            <li>
              <RouterLink to="/news" class="group inline-flex items-center transition-colors duration-300 hover:text-gold-400">
                <span class="mr-2 h-px w-0 bg-gold-400 transition-all duration-300 ease-luxe group-hover:w-3"></span>
                News & Updates
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/calendar" class="group inline-flex items-center transition-colors duration-300 hover:text-gold-400">
                <span class="mr-2 h-px w-0 bg-gold-400 transition-all duration-300 ease-luxe group-hover:w-3"></span>
                Event Calendar
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/volunteers" class="group inline-flex items-center transition-colors duration-300 hover:text-gold-400">
                <span class="mr-2 h-px w-0 bg-gold-400 transition-all duration-300 ease-luxe group-hover:w-3"></span>
                Volunteer Teams
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/about" class="group inline-flex items-center transition-colors duration-300 hover:text-gold-400">
                <span class="mr-2 h-px w-0 bg-gold-400 transition-all duration-300 ease-luxe group-hover:w-3"></span>
                About Our Church
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="mb-4 font-serif text-lg font-semibold text-gold-400">Visit Us</h4>
          <p class="text-sm leading-relaxed text-navy-200">
            Jl. Wahid Hasyim No. 88<br />
            Menteng, Jakarta Pusat 10340<br />
            Indonesia
          </p>
          <p class="mt-3 text-sm text-navy-200">
            <span class="text-gold-400">☎</span> +62 21 3190 1234<br />
            <span class="text-gold-400">✉</span> info@gkimenteng.org
          </p>
        </div>

        <div>
          <h4 class="mb-4 font-serif text-lg font-semibold text-gold-400">Stay Connected</h4>
          <p class="mb-4 text-sm leading-relaxed text-navy-200">
            Receive weekly announcements and event updates in your inbox.
          </p>
          <form class="space-y-3" @submit.prevent="subscribe">
            <div class="relative">
              <input
                v-model="email"
                type="email"
                required
                placeholder="Your email address"
                class="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-navy-300 transition-all duration-300 focus:border-gold-400/50 focus:bg-white/10 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              class="btn-gold w-full !py-2.5 text-sm"
              :class="subscribed ? '!bg-none !bg-emerald-500' : ''"
            >
              {{ subscribed ? 'Subscribed!' : 'Subscribe' }}
            </button>
          </form>
        </div>
      </div>

      <div class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-navy-300 sm:flex-row">
        <p>© {{ year }} GKI Menteng. All rights reserved.</p>
        <p class="text-gold-400/80">Soli Deo Gloria</p>
      </div>
    </div>
  </footer>
</template>
