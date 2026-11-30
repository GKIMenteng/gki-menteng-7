<script setup>
import { ref, computed } from 'vue'
import { useChurchStore } from '@/stores/church'
import { sanitizeRichText } from '@/utils/richText'
import { ChevronLeftIcon, ChevronRightIcon, CalendarDaysIcon, ClockIcon, MapPinIcon } from '@heroicons/vue/24/outline'

const store = useChurchStore()
const today = new Date()
const currentDate = new Date(today.getFullYear(), today.getMonth(), 1)
const viewDate = ref(currentDate)
const selectedDate = ref(null)

const monthName = computed(() =>
  viewDate.value.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
)

const daysInMonth = computed(() => {
  const year = viewDate.value.getFullYear()
  const month = viewDate.value.getMonth()
  return new Date(year, month + 1, 0).getDate()
})

const startDayOfWeek = computed(() => {
  const year = viewDate.value.getFullYear()
  const month = viewDate.value.getMonth()
  return new Date(year, month, 1).getDay()
})

const calendarDays = computed(() => {
  const days = []
  for (let i = 0; i < startDayOfWeek.value; i++) days.push(null)
  for (let d = 1; d <= daysInMonth.value; d++) {
    const y = viewDate.value.getFullYear()
    const m = String(viewDate.value.getMonth() + 1).padStart(2, '0')
    const dayStr = String(d).padStart(2, '0')
    days.push({ day: d, date: `${y}-${m}-${dayStr}` })
  }
  return days
})

const eventsForDate = (dateStr) => store.displayEvents.filter((e) => e.date === dateStr)
const eventTeamFor = (event) =>
  ['Musician', 'Multimedia', 'Soundman', 'Streaming']
    .map((role) => ({
      role,
      names: (event.volunteerAssignments?.[role] ?? [])
        .map((id) => store.volunteers.find((volunteer) => volunteer.id === id)?.name)
        .filter(Boolean),
    }))
    .filter((group) => group.names.length)

const typeColors = {
  worship: 'bg-royal-100 text-royal-800 border-royal-300',
  study: 'bg-blue-100 text-blue-800 border-blue-300',
  youth: 'bg-gold-100 text-gold-800 border-gold-300',
  prayer: 'bg-purple-100 text-purple-800 border-purple-300',
  ministry: 'bg-emerald-100 text-emerald-800 border-emerald-300',
}

const typeDots = {
  worship: 'bg-royal-500',
  study: 'bg-blue-500',
  youth: 'bg-gold-500',
  prayer: 'bg-purple-500',
  ministry: 'bg-emerald-500',
}

const weekdayLabels = [
  { full: 'Sun', short: 'S' },
  { full: 'Mon', short: 'M' },
  { full: 'Tue', short: 'T' },
  { full: 'Wed', short: 'W' },
  { full: 'Thu', short: 'T' },
  { full: 'Fri', short: 'F' },
  { full: 'Sat', short: 'S' },
]

const prevMonth = () => {
  viewDate.value = new Date(viewDate.value.getFullYear(), viewDate.value.getMonth() - 1, 1)
}
const nextMonth = () => {
  viewDate.value = new Date(viewDate.value.getFullYear(), viewDate.value.getMonth() + 1, 1)
}

const upcomingEvents = computed(() =>
  [...store.displayEvents]
    .filter((event) => event.date >= `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`)
    .sort((a, b) => a.date.localeCompare(b.date)),
)

const selectedEvents = computed(() => (selectedDate.value ? eventsForDate(selectedDate.value) : []))
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-navy-50 to-white pt-20">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div v-reveal class="relative isolate mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-royal-950 via-royal-900 to-navy-950 px-5 py-12 text-center shadow-luxury sm:px-10 sm:py-16">
        <div class="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full bg-gold-400/15 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-28 -left-8 -z-10 h-64 w-64 rounded-full bg-royal-400/20 blur-3xl"></div>
        <span class="eyebrow text-gold-300">{{ store.displayHome.calendarBadge }}</span>
        <h1 class="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">{{ store.displayHome.calendarTitle }}</h1>
        <p class="mx-auto mt-4 max-w-2xl text-sm leading-7 text-navy-100 sm:text-base">
          {{ store.displayHome.calendarDescription }}
        </p>
      </div>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <!-- Calendar -->
        <div v-reveal class="card !p-4 sm:!p-6 lg:col-span-2">
          <div class="mb-6 flex items-center justify-between">
            <button
              class="group rounded-xl p-2 text-royal-700 transition-all duration-300 ease-luxe hover:bg-royal-50 hover:text-royal-900"
              aria-label="Previous month"
              @click="prevMonth"
            >
              <ChevronLeftIcon class="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>
            <h2 class="font-serif text-xl font-bold text-royal-900 sm:text-2xl">{{ monthName }}</h2>
            <button
              class="group rounded-xl p-2 text-royal-700 transition-all duration-300 ease-luxe hover:bg-royal-50 hover:text-royal-900"
              aria-label="Next month"
              @click="nextMonth"
            >
              <ChevronRightIcon class="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>

          <transition name="month" mode="out-in">
            <div :key="monthName">
              <div class="mb-2 grid grid-cols-7 gap-1">
                <div
                  v-for="(d, i) in weekdayLabels"
                  :key="i"
                  class="py-2 text-center text-xs font-semibold uppercase tracking-wider text-navy-500"
                >
                  <span class="sm:hidden">{{ d.short }}</span>
                  <span class="hidden sm:inline">{{ d.full }}</span>
                </div>
              </div>

              <div class="grid grid-cols-7 gap-1">
                <div v-for="(day, idx) in calendarDays" :key="idx" class="min-h-[64px] sm:min-h-[84px]">
                  <div v-if="day" class="h-full">
                    <button
                      :class="[
                        'h-full w-full rounded-lg border p-1.5 text-left transition-all duration-300 ease-luxe sm:p-2',
                        selectedDate === day.date
                          ? 'border-royal-500 bg-royal-50 shadow-luxury'
                          : 'border-transparent hover:border-royal-200 hover:bg-royal-50/60',
                      ]"
                      @click="selectedDate = day.date"
                    >
                      <span class="text-xs font-semibold text-navy-800 sm:text-sm">{{ day.day }}</span>

                      <div class="mt-1 hidden space-y-1 sm:block">
                        <div
                          v-for="ev in eventsForDate(day.date).slice(0, 2)"
                          :key="ev.id"
                          :class="['truncate rounded border px-1.5 py-0.5 text-[10px]', typeColors[ev.type]]"
                        >
                          {{ ev.title }}
                        </div>
                        <div v-if="eventsForDate(day.date).length > 2" class="pl-1 text-[10px] text-navy-500">
                          +{{ eventsForDate(day.date).length - 2 }} more
                        </div>
                      </div>

                      <div class="mt-1.5 flex flex-wrap gap-0.5 sm:hidden">
                        <span
                          v-for="ev in eventsForDate(day.date).slice(0, 3)"
                          :key="ev.id"
                          :class="['h-1.5 w-1.5 rounded-full', typeDots[ev.type]]"
                        ></span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </transition>

          <div class="mt-6 flex flex-wrap gap-4 border-t border-royal-50 pt-4">
            <div v-for="(color, type) in typeDots" :key="type" class="flex items-center gap-1.5">
              <span :class="['h-2 w-2 rounded-full', color]"></span>
              <span class="text-xs capitalize text-navy-500">{{ type }}</span>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <transition
            enter-active-class="transition duration-300 ease-luxe"
            enter-from-class="opacity-0 translate-y-3"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
          >
            <div v-if="selectedDate" class="card">
              <h3 class="mb-4 flex items-center gap-2 font-serif text-lg font-bold text-royal-900">
                <CalendarDaysIcon class="h-5 w-5 text-gold-600" />
                {{
                  new Date(selectedDate + 'T00:00').toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })
                }}
              </h3>
              <div v-if="selectedEvents.length" class="space-y-3">
                <div
                  v-for="ev in selectedEvents"
                  :key="ev.id"
                  :class="['rounded-lg border p-3 transition-transform duration-300 ease-luxe hover:translate-x-1', typeColors[ev.type]]"
                >
                  <p class="text-sm font-semibold">{{ ev.title }}</p>
                  <p v-if="ev.time" class="mt-1 flex items-center gap-1 text-xs opacity-80">
                    <ClockIcon class="h-3.5 w-3.5" /> {{ ev.time }}
                  </p>
                  <p v-if="ev.location" class="mt-0.5 flex items-center gap-1 text-xs opacity-80">
                    <MapPinIcon class="h-3.5 w-3.5" /> {{ ev.location }}
                  </p>
                  <div v-if="ev.description" class="rich-content mt-2 text-xs leading-relaxed opacity-90" v-html="sanitizeRichText(ev.description)"></div>
                  <div v-if="eventTeamFor(ev).length" class="mt-3 border-t border-current/10 pt-2">
                    <p class="mb-1 text-[10px] font-bold uppercase tracking-wider opacity-70">Serving team</p>
                    <p v-for="group in eventTeamFor(ev)" :key="group.role" class="text-xs">
                      <span class="font-semibold">{{ group.role }}:</span> {{ group.names.join(', ') }}
                    </p>
                  </div>
                </div>
              </div>
              <p v-else class="text-sm text-navy-500">No events on this day.</p>
            </div>
          </transition>

          <div v-reveal="{ delay: 120 }" class="card">
            <h3 class="mb-4 font-serif text-xl font-bold text-royal-900">Upcoming Events</h3>
            <div v-if="upcomingEvents.length" class="max-h-[500px] space-y-3 overflow-y-auto pr-1">
              <div
                v-for="ev in upcomingEvents"
                :key="ev.id"
                class="group flex items-start space-x-3 border-b border-royal-50 pb-3 transition-colors duration-300 last:border-0"
              >
                <div
                  class="flex h-12 w-12 flex-shrink-0 flex-col items-center justify-center rounded-lg bg-gradient-to-br from-royal-700 to-royal-950 text-white shadow-luxury transition-transform duration-300 ease-luxe group-hover:scale-105"
                >
                  <span class="text-[10px] uppercase leading-none">
                    {{ new Date(ev.date + 'T00:00').toLocaleDateString('en-US', { month: 'short' }) }}
                  </span>
                  <span class="text-lg font-bold leading-none">{{ new Date(ev.date + 'T00:00').getDate() }}</span>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-semibold text-navy-800">{{ ev.title }}</p>
                  <p class="mt-0.5 text-xs text-navy-500">{{ ev.time }} · {{ ev.location }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
