<script setup>
import { reactive, ref } from 'vue'
import AdminModal from '@/components/admin/AdminModal.vue'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'
import RichTextEditor from '@/components/admin/RichTextEditor.vue'
import { useChurchStore } from '@/stores/church'
import { RouterLink } from 'vue-router'
import {
  CalendarDaysIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  MapPinIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/vue/24/outline'

const church = useChurchStore()
const volunteerRoles = ['Musician', 'Multimedia', 'Soundman', 'Streaming']
const volunteerGroups = [
  { role: 'Musician', required: true },
  { role: 'Multimedia', required: true },
  { role: 'Soundman', required: true },
  { role: 'Streaming', required: false },
]
const rolesFor = (volunteer) =>
  Array.isArray(volunteer.roles) ? volunteer.roles : volunteer.role ? [volunteer.role] : []
const volunteersFor = (role) =>
  church.volunteers.filter((volunteer) => volunteer.status === 'active' && rolesFor(volunteer).includes(role))
const assignmentsFor = (event, role) => {
  const ids = event.volunteerAssignments?.[role] ?? []
  return ids.map((id) => church.volunteers.find((volunteer) => volunteer.id === id)).filter(Boolean)
}

const eventTypes = ['worship', 'study', 'youth', 'prayer', 'ministry']

const typeStyles = {
  worship: 'bg-royal-100 text-royal-700',
  study: 'bg-blue-100 text-blue-700',
  youth: 'bg-gold-100 text-gold-700',
  prayer: 'bg-purple-100 text-purple-700',
  ministry: 'bg-emerald-100 text-emerald-700',
}

const modalOpen = ref(false)
const editingId = ref(null)
const saving = ref(false)
const formError = ref('')
const message = ref('')

const deleteTarget = ref(null)
const deleting = ref(false)

const form = reactive({
  title: '',
  date: '',
  time: '',
  location: '',
  type: 'worship',
  description: '',
  volunteerAssignments: { Musician: [], Multimedia: [], Soundman: [], Streaming: [] },
})

const resetForm = () => {
  Object.assign(form, {
    title: '',
    date: '',
    time: '',
    location: '',
    type: 'worship',
    description: '',
    volunteerAssignments: { Musician: [], Multimedia: [], Soundman: [], Streaming: [] },
  })
}

const openCreate = () => {
  editingId.value = null
  resetForm()
  form.date = new Date().toISOString().slice(0, 10)
  formError.value = ''
  modalOpen.value = true
}

const openEdit = (item) => {
  editingId.value = item.id
  Object.assign(form, {
    title: item.title ?? '',
    date: item.date ?? '',
    time: item.time ?? '',
    location: item.location ?? '',
    type: item.type ?? 'worship',
    description: item.description ?? '',
    volunteerAssignments: {
      Musician: [...(item.volunteerAssignments?.Musician ?? [])],
      Multimedia: [...(item.volunteerAssignments?.Multimedia ?? [])],
      Soundman: [...(item.volunteerAssignments?.Soundman ?? [])],
      Streaming: [...(item.volunteerAssignments?.Streaming ?? [])],
    },
  })
  formError.value = ''
  modalOpen.value = true
}

const save = async () => {
  if (!form.title.trim()) {
    formError.value = 'Please enter an event title.'
    return
  }
  if (!form.date) {
    formError.value = 'Please choose a date.'
    return
  }
  if (!form.volunteerAssignments.Musician.length || !form.volunteerAssignments.Multimedia.length || !form.volunteerAssignments.Soundman.length) {
    formError.value = 'Choose at least one active Musician, Multimedia, and Soundman volunteer.'
    return
  }

  saving.value = true
  formError.value = ''
  message.value = ''

  try {
    const payload = {
      title: form.title.trim(),
      date: form.date,
      time: form.time.trim(),
      location: form.location.trim(),
      type: form.type,
      description: form.description.trim(),
      volunteerAssignments: {
        Musician: [...form.volunteerAssignments.Musician],
        Multimedia: [...form.volunteerAssignments.Multimedia],
        Soundman: [...form.volunteerAssignments.Soundman],
        Streaming: [...form.volunteerAssignments.Streaming],
      },
    }

    if (editingId.value) {
      await church.updateEvent(editingId.value, payload)
      message.value = 'Event updated.'
    } else {
      await church.createEvent(payload)
      message.value = 'Event added to the calendar.'
    }
    modalOpen.value = false
  } catch (err) {
    formError.value = err?.message || 'Unable to save this event.'
  } finally {
    saving.value = false
  }
}

const confirmDelete = async () => {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await church.deleteEvent(deleteTarget.value.id)
    message.value = 'Event deleted.'
    deleteTarget.value = null
  } catch (err) {
    formError.value = err?.message || 'Unable to delete this event.'
  } finally {
    deleting.value = false
  }
}

const formatDate = (value) => {
  if (!value) return 'No date'
  return new Date(`${value}T00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
</script>

<template>
  <div>
    <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span class="eyebrow">Content</span>
        <h1 class="mt-2 font-serif text-3xl font-bold text-royal-900 md:text-4xl">Calendar</h1>
        <p class="mt-2 text-navy-600">Manage worship services, studies, and special events.</p>
      </div>
      <button class="btn-gold flex-shrink-0" @click="openCreate">
        <PlusIcon class="h-4 w-4" /> Add event
      </button>
    </div>

    <div
      v-if="message"
      class="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
    >
      <CheckCircleIcon class="h-4 w-4" /> {{ message }}
    </div>
    <div
      v-if="formError && !modalOpen"
      class="mb-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      <ExclamationTriangleIcon class="h-4 w-4" /> {{ formError }}
    </div>

    <div
      v-if="!church.events.length"
      class="admin-panel flex flex-col items-center justify-center py-16 text-center"
    >
      <CalendarDaysIcon class="mb-3 h-12 w-12 text-royal-200" />
      <p class="font-serif text-lg font-bold text-royal-900">No events yet</p>
      <p class="mt-1 max-w-md text-sm text-navy-500">
        Add an event, or import the starter content from the dashboard. The public calendar currently shows the
        built-in starter events.
      </p>
      <button class="btn-gold mt-5" @click="openCreate">
        <PlusIcon class="h-4 w-4" /> Add event
      </button>
    </div>

    <div v-else class="space-y-4">
      <article
        v-for="item in church.events"
        :key="item.id"
        class="admin-panel flex flex-col gap-4 sm:flex-row sm:items-center"
      >
        <div class="flex h-16 w-16 flex-shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-royal-700 to-royal-950 text-white shadow-luxury">
          <span class="text-[10px] uppercase leading-none">
            {{ new Date(item.date + 'T00:00').toLocaleDateString('en-US', { month: 'short' }) }}
          </span>
          <span class="text-xl font-bold leading-none">{{ new Date(item.date + 'T00:00').getDate() }}</span>
        </div>

        <div class="min-w-0 flex-1">
          <div class="mb-1 flex flex-wrap items-center gap-2">
            <span :class="['rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider', typeStyles[item.type] ?? 'bg-navy-100 text-navy-600']">
              {{ item.type || 'event' }}
            </span>
            <span class="text-xs text-navy-500">{{ formatDate(item.date) }}</span>
          </div>
          <h2 class="truncate font-serif text-lg font-bold text-royal-900">{{ item.title }}</h2>
          <p class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-navy-500">
            <span v-if="item.time" class="inline-flex items-center gap-1">
              <ClockIcon class="h-3.5 w-3.5" /> {{ item.time }}
            </span>
            <span v-if="item.location" class="inline-flex items-center gap-1">
              <MapPinIcon class="h-3.5 w-3.5" /> {{ item.location }}
            </span>
          </p>
          <div v-if="item.volunteerAssignments" class="mt-3 flex flex-wrap gap-1.5">
            <span
              v-for="role in volunteerRoles.filter((name) => assignmentsFor(item, name).length)"
              :key="role"
              class="rounded-full bg-royal-50 px-2.5 py-1 text-[10px] font-semibold text-royal-800"
            >
              {{ role }}: {{ assignmentsFor(item, role).map((volunteer) => volunteer.name).join(', ') }}
            </span>
          </div>
        </div>

        <div class="flex flex-shrink-0 gap-2">
          <button class="btn-outline !px-3 !py-2" aria-label="Edit event" @click="openEdit(item)">
            <PencilSquareIcon class="h-4 w-4" />
          </button>
          <button class="btn-danger !px-3 !py-2" aria-label="Delete event" @click="deleteTarget = item">
            <TrashIcon class="h-4 w-4" />
          </button>
        </div>
      </article>
    </div>

    <AdminModal
      :open="modalOpen"
      :title="editingId ? 'Edit event' : 'Add event'"
      subtitle="Events are saved to Firestore and appear on the public calendar."
      size="max-w-2xl"
      @close="modalOpen = false"
    >
      <form class="space-y-4" @submit.prevent="save">
        <div>
          <label class="label-luxe" for="event-title">Title</label>
          <input id="event-title" v-model="form.title" class="input-luxe" placeholder="Event title" />
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="label-luxe" for="event-date">Date</label>
            <input id="event-date" v-model="form.date" type="date" class="input-luxe" />
          </div>
          <div>
            <label class="label-luxe" for="event-time">Time</label>
            <input id="event-time" v-model="form.time" class="input-luxe" placeholder="e.g. 09:00" />
          </div>
          <div>
            <label class="label-luxe" for="event-location">Location</label>
            <input id="event-location" v-model="form.location" class="input-luxe" placeholder="e.g. Main Sanctuary" />
          </div>
          <div>
            <label class="label-luxe" for="event-type">Type</label>
            <select id="event-type" v-model="form.type" class="input-luxe capitalize">
              <option v-for="type in eventTypes" :key="type" :value="type" class="capitalize">{{ type }}</option>
            </select>
          </div>
        </div>

        <section class="space-y-3 rounded-2xl border border-royal-100 bg-navy-50/60 p-4 sm:p-5">
          <div>
            <h3 class="font-serif text-lg font-bold text-royal-900">Serving team</h3>
            <p class="mt-1 text-xs leading-relaxed text-navy-500">Choose active volunteers from your volunteer list. Musician, Multimedia, and Soundman are required; Streaming is optional.</p>
          </div>

          <div v-for="group in volunteerGroups" :key="group.role" class="rounded-xl border border-royal-100 bg-white p-3 sm:p-4">
            <div class="mb-3 flex flex-wrap items-center gap-2">
              <h4 class="text-sm font-bold text-royal-900">{{ group.role }}</h4>
              <span :class="group.required ? 'bg-gold-100 text-gold-800' : 'bg-navy-100 text-navy-600'" class="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                {{ group.required ? 'Required' : 'Optional' }}
              </span>
              <span class="text-xs text-navy-400">Select one or more</span>
            </div>
            <div v-if="volunteersFor(group.role).length" class="grid gap-2 sm:grid-cols-2">
              <label
                v-for="volunteer in volunteersFor(group.role)"
                :key="volunteer.id"
                :class="[
                  'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 transition-all focus-within:ring-2 focus-within:ring-gold-300 focus-within:ring-offset-2',
                  form.volunteerAssignments[group.role].includes(volunteer.id) ? 'border-royal-300 bg-royal-50 shadow-sm' : 'border-navy-100 bg-white hover:border-royal-200',
                ]"
              >
                <input v-model="form.volunteerAssignments[group.role]" type="checkbox" :value="volunteer.id" class="h-4 w-4 rounded border-royal-200 accent-royal-700" />
                <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 text-[10px] font-bold text-white">
                  {{ volunteer.avatar || volunteer.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase() }}
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm font-semibold text-navy-800">{{ volunteer.name }}</span>
                  <span v-if="group.role === 'Musician' && (volunteer.subroles?.length || volunteer.subrole)" class="block truncate text-[11px] text-navy-500">
                    {{ (volunteer.subroles?.length ? volunteer.subroles : [volunteer.subrole]).join(', ') }}
                  </span>
                </span>
              </label>
            </div>
            <p v-else class="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              No active {{ group.role }} volunteers available.
              <RouterLink :to="{ name: 'admin-volunteers' }" class="font-bold underline underline-offset-2">Manage volunteers</RouterLink>
            </p>
          </div>
        </section>

        <div>
          <label class="label-luxe" for="event-description">Description</label>
          <RichTextEditor id="event-description" v-model="form.description" placeholder="Optional details about the event." />
        </div>

        <div
          v-if="formError"
          class="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <ExclamationTriangleIcon class="h-4 w-4" /> {{ formError }}
        </div>

        <div class="flex justify-end gap-3 pt-2">
          <button type="button" class="btn-outline" @click="modalOpen = false">Cancel</button>
          <button type="submit" class="btn-gold" :disabled="saving">
            {{ saving ? 'Saving…' : editingId ? 'Save changes' : 'Add event' }}
          </button>
        </div>
      </form>
    </AdminModal>

    <ConfirmDialog
      :open="Boolean(deleteTarget)"
      title="Delete event"
      :message="`Delete “${deleteTarget?.title ?? ''}”? This cannot be undone.`"
      :busy="deleting"
      @cancel="deleteTarget = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
