<script setup>
import { reactive, ref, watch } from 'vue'
import { useChurchStore } from '@/stores/church'
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

const church = useChurchStore()

const form = reactive({
  heroBadge: '',
  heroTitle: '',
  heroHighlight: '',
  heroTitleEnd: '',
  heroSubtitle: '',
  totalMembers: 0,
  weeklyAttendance: 0,
  ctaTitle: '',
  ctaText: '',
  newsBadge: '',
  newsTitle: '',
  newsDescription: '',
  calendarBadge: '',
  calendarTitle: '',
  calendarDescription: '',
  volunteersBadge: '',
  volunteersTitle: '',
  volunteersDescription: '',
  eventsButton: '',
  aboutButton: '',
  featuredBadge: '',
  featuredTitle: '',
  featuredLink: '',
  volunteerButton: '',
})

const saving = ref(false)
const message = ref('')
const error = ref('')

watch(
  () => church.displayHome,
  (value) => Object.assign(form, value),
  { immediate: true, deep: true },
)

const save = async () => {
  saving.value = true
  message.value = ''
  error.value = ''
  try {
    await church.saveHomeContent({
      heroBadge: form.heroBadge,
      heroTitle: form.heroTitle,
      heroHighlight: form.heroHighlight,
      heroTitleEnd: form.heroTitleEnd,
      heroSubtitle: form.heroSubtitle,
      totalMembers: Number(form.totalMembers) || 0,
      weeklyAttendance: Number(form.weeklyAttendance) || 0,
      ctaTitle: form.ctaTitle,
      ctaText: form.ctaText,
      newsBadge: form.newsBadge,
      newsTitle: form.newsTitle,
      newsDescription: form.newsDescription,
      calendarBadge: form.calendarBadge,
      calendarTitle: form.calendarTitle,
      calendarDescription: form.calendarDescription,
      volunteersBadge: form.volunteersBadge,
      volunteersTitle: form.volunteersTitle,
      volunteersDescription: form.volunteersDescription,
      eventsButton: form.eventsButton,
      aboutButton: form.aboutButton,
      featuredBadge: form.featuredBadge,
      featuredTitle: form.featuredTitle,
      featuredLink: form.featuredLink,
      volunteerButton: form.volunteerButton,
    })
    message.value = 'Home content saved to Firestore.'
  } catch (err) {
    error.value = err?.message || 'Unable to save home content.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-8">
      <span class="eyebrow">Home Page</span>
      <h1 class="mt-2 font-serif text-3xl font-bold text-royal-900 md:text-4xl">Home Content</h1>
      <p class="mt-2 text-navy-600">Update the hero, key statistics, and call to action.</p>
    </div>

    <div
      v-if="message"
      class="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
    >
      <CheckCircleIcon class="h-4 w-4" /> {{ message }}
    </div>
    <div
      v-if="error"
      class="mb-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      <ExclamationTriangleIcon class="h-4 w-4" /> {{ error }}
    </div>

    <form class="space-y-6" @submit.prevent="save">
      <div class="admin-panel">
        <h2 class="mb-4 font-serif text-lg font-bold text-royal-900">Hero section</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="sm:col-span-2">
            <label class="label-luxe" for="heroBadge">Badge text</label>
            <input id="heroBadge" v-model="form.heroBadge" class="input-luxe" />
          </div>
          <div>
            <label class="label-luxe" for="heroTitle">Heading line 1</label>
            <input id="heroTitle" v-model="form.heroTitle" class="input-luxe" />
          </div>
          <div>
            <label class="label-luxe" for="heroHighlight">Highlighted word</label>
            <input id="heroHighlight" v-model="form.heroHighlight" class="input-luxe" />
          </div>
          <div class="sm:col-span-2">
            <label class="label-luxe" for="heroTitleEnd">Heading line 2</label>
            <input id="heroTitleEnd" v-model="form.heroTitleEnd" class="input-luxe" />
          </div>
          <div class="sm:col-span-2">
            <label class="label-luxe" for="heroSubtitle">Subtitle</label>
            <textarea id="heroSubtitle" v-model="form.heroSubtitle" rows="3" class="input-luxe"></textarea>
          </div>
        </div>
      </div>

      <div class="admin-panel">
        <h2 class="mb-4 font-serif text-lg font-bold text-royal-900">Key statistics</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="label-luxe" for="totalMembers">Total members</label>
            <input id="totalMembers" v-model.number="form.totalMembers" type="number" min="0" class="input-luxe" />
          </div>
          <div>
            <label class="label-luxe" for="weeklyAttendance">Weekly attendance</label>
            <input
              id="weeklyAttendance"
              v-model.number="form.weeklyAttendance"
              type="number"
              min="0"
              class="input-luxe"
            />
          </div>
        </div>
        <p class="mt-3 text-xs text-navy-500">
          Active volunteers and upcoming events are calculated automatically from their collections.
        </p>
      </div>

      <div class="admin-panel">
        <h2 class="mb-4 font-serif text-lg font-bold text-royal-900">Call to action</h2>
        <div class="grid gap-4">
          <div>
            <label class="label-luxe" for="ctaTitle">Title</label>
            <input id="ctaTitle" v-model="form.ctaTitle" class="input-luxe" />
          </div>
          <div>
            <label class="label-luxe" for="ctaText">Description</label>
            <textarea id="ctaText" v-model="form.ctaText" rows="3" class="input-luxe"></textarea>
          </div>
        </div>
      </div>

      <div class="admin-panel">
        <h2 class="mb-4 font-serif text-lg font-bold text-royal-900">News page introduction</h2>
        <div class="grid gap-4">
          <div><label class="label-luxe" for="newsBadge">Eyebrow</label><input id="newsBadge" v-model="form.newsBadge" class="input-luxe" /></div>
          <div><label class="label-luxe" for="newsTitle">Heading</label><input id="newsTitle" v-model="form.newsTitle" class="input-luxe" /></div>
          <div><label class="label-luxe" for="newsDescription">Description</label><textarea id="newsDescription" v-model="form.newsDescription" rows="2" class="input-luxe"></textarea></div>
        </div>
      </div>

      <div class="admin-panel">
        <h2 class="mb-4 font-serif text-lg font-bold text-royal-900">Calendar page introduction</h2>
        <div class="grid gap-4">
          <div><label class="label-luxe" for="calendarBadge">Eyebrow</label><input id="calendarBadge" v-model="form.calendarBadge" class="input-luxe" /></div>
          <div><label class="label-luxe" for="calendarTitle">Heading</label><input id="calendarTitle" v-model="form.calendarTitle" class="input-luxe" /></div>
          <div><label class="label-luxe" for="calendarDescription">Description</label><textarea id="calendarDescription" v-model="form.calendarDescription" rows="2" class="input-luxe"></textarea></div>
        </div>
      </div>

      <div class="admin-panel">
        <h2 class="mb-4 font-serif text-lg font-bold text-royal-900">Volunteers page introduction</h2>
        <div class="grid gap-4">
          <div><label class="label-luxe" for="volunteersBadge">Eyebrow</label><input id="volunteersBadge" v-model="form.volunteersBadge" class="input-luxe" /></div>
          <div><label class="label-luxe" for="volunteersTitle">Heading</label><input id="volunteersTitle" v-model="form.volunteersTitle" class="input-luxe" /></div>
          <div><label class="label-luxe" for="volunteersDescription">Description</label><textarea id="volunteersDescription" v-model="form.volunteersDescription" rows="2" class="input-luxe"></textarea></div>
        </div>
      </div>

      <div class="admin-panel">
        <h2 class="mb-4 font-serif text-lg font-bold text-royal-900">Home page section labels</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <div><label class="label-luxe" for="eventsButton">Events button</label><input id="eventsButton" v-model="form.eventsButton" class="input-luxe" /></div>
          <div><label class="label-luxe" for="aboutButton">About button</label><input id="aboutButton" v-model="form.aboutButton" class="input-luxe" /></div>
          <div><label class="label-luxe" for="featuredBadge">News eyebrow</label><input id="featuredBadge" v-model="form.featuredBadge" class="input-luxe" /></div>
          <div><label class="label-luxe" for="featuredTitle">News heading</label><input id="featuredTitle" v-model="form.featuredTitle" class="input-luxe" /></div>
          <div><label class="label-luxe" for="featuredLink">News link label</label><input id="featuredLink" v-model="form.featuredLink" class="input-luxe" /></div>
          <div><label class="label-luxe" for="volunteerButton">Volunteer button</label><input id="volunteerButton" v-model="form.volunteerButton" class="input-luxe" /></div>
        </div>
      </div>

      <div class="flex justify-end">
        <button type="submit" class="btn-gold" :disabled="saving">
          {{ saving ? 'Saving…' : 'Save changes' }}
        </button>
      </div>
    </form>
  </div>
</template>
