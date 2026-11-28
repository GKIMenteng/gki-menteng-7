<script setup>
import { reactive, ref } from 'vue'
import AdminModal from '@/components/admin/AdminModal.vue'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'
import { useChurchStore } from '@/stores/church'
import {
  CheckCircleIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  PencilSquareIcon,
  PhoneIcon,
  PlusIcon,
  TrashIcon,
  UserGroupIcon,
} from '@heroicons/vue/24/outline'

const church = useChurchStore()

const modalOpen = ref(false)
const editingId = ref(null)
const saving = ref(false)
const formError = ref('')
const message = ref('')

const deleteTarget = ref(null)
const deleting = ref(false)

const form = reactive({
  name: '',
  role: '',
  email: '',
  phone: '',
  joined: '',
  status: 'active',
  avatar: '',
})

const resetForm = () => {
  Object.assign(form, {
    name: '',
    role: '',
    email: '',
    phone: '',
    joined: '',
    status: 'active',
    avatar: '',
  })
}

const initialsFromName = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

const openCreate = () => {
  editingId.value = null
  resetForm()
  form.joined = String(new Date().getFullYear())
  formError.value = ''
  modalOpen.value = true
}

const openEdit = (item) => {
  editingId.value = item.id
  Object.assign(form, {
    name: item.name ?? '',
    role: item.role ?? '',
    email: item.email ?? '',
    phone: item.phone ?? '',
    joined: item.joined ?? '',
    status: item.status ?? 'active',
    avatar: item.avatar ?? '',
  })
  formError.value = ''
  modalOpen.value = true
}

const save = async () => {
  if (!form.name.trim()) {
    formError.value = 'Please enter the volunteer name.'
    return
  }
  if (!form.role.trim()) {
    formError.value = 'Please enter a role.'
    return
  }

  saving.value = true
  formError.value = ''
  message.value = ''

  try {
    const payload = {
      name: form.name.trim(),
      role: form.role.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      joined: form.joined.trim(),
      status: form.status,
      avatar: form.avatar.trim().toUpperCase() || initialsFromName(form.name),
    }

    if (editingId.value) {
      await church.updateVolunteer(editingId.value, payload)
      message.value = 'Volunteer updated.'
    } else {
      await church.createVolunteer(payload)
      message.value = 'Volunteer added.'
    }
    modalOpen.value = false
  } catch (err) {
    formError.value = err?.message || 'Unable to save this volunteer.'
  } finally {
    saving.value = false
  }
}

const confirmDelete = async () => {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await church.deleteVolunteer(deleteTarget.value.id)
    message.value = 'Volunteer removed.'
    deleteTarget.value = null
  } catch (err) {
    formError.value = err?.message || 'Unable to remove this volunteer.'
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span class="eyebrow">Content</span>
        <h1 class="mt-2 font-serif text-3xl font-bold text-royal-900 md:text-4xl">Volunteers</h1>
        <p class="mt-2 text-navy-600">Manage the people serving across our ministries.</p>
      </div>
      <button class="btn-gold flex-shrink-0" @click="openCreate">
        <PlusIcon class="h-4 w-4" /> Add volunteer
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
      v-if="!church.volunteers.length"
      class="admin-panel flex flex-col items-center justify-center py-16 text-center"
    >
      <UserGroupIcon class="mb-3 h-12 w-12 text-royal-200" />
      <p class="font-serif text-lg font-bold text-royal-900">No volunteers yet</p>
      <p class="mt-1 max-w-md text-sm text-navy-500">
        Add your first volunteer, or import the starter content from the dashboard. The public page currently shows
        the built-in starter volunteers.
      </p>
      <button class="btn-gold mt-5" @click="openCreate">
        <PlusIcon class="h-4 w-4" /> Add volunteer
      </button>
    </div>

    <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <article v-for="item in church.volunteers" :key="item.id" class="admin-panel flex flex-col">
        <div class="flex items-start gap-3">
          <div class="relative flex-shrink-0">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-royal-700 to-royal-950 font-serif text-base font-bold text-white">
              {{ item.avatar || initialsFromName(item.name) }}
            </span>
            <span
              :class="[
                'absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white',
                item.status === 'active' ? 'bg-emerald-500' : 'bg-gray-400',
              ]"
            ></span>
          </div>
          <div class="min-w-0 flex-1">
            <h2 class="truncate font-serif text-base font-bold text-royal-900">{{ item.name }}</h2>
            <p class="truncate text-sm font-medium text-gold-600">{{ item.role }}</p>
            <span
              :class="[
                'mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                item.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-navy-100 text-navy-600',
              ]"
            >
              {{ item.status || 'active' }}
            </span>
          </div>
        </div>

        <div class="mt-3 flex-1 space-y-1 text-xs text-navy-500">
          <p v-if="item.email" class="flex items-center gap-1.5 truncate">
            <EnvelopeIcon class="h-3.5 w-3.5 flex-shrink-0" /> {{ item.email }}
          </p>
          <p v-if="item.phone" class="flex items-center gap-1.5">
            <PhoneIcon class="h-3.5 w-3.5 flex-shrink-0" /> {{ item.phone }}
          </p>
          <p v-if="item.joined" class="text-navy-400">Serving since {{ item.joined }}</p>
        </div>

        <div class="mt-4 flex justify-end gap-2 border-t border-royal-50 pt-3">
          <button class="btn-outline !px-3 !py-2" aria-label="Edit volunteer" @click="openEdit(item)">
            <PencilSquareIcon class="h-4 w-4" />
          </button>
          <button class="btn-danger !px-3 !py-2" aria-label="Remove volunteer" @click="deleteTarget = item">
            <TrashIcon class="h-4 w-4" />
          </button>
        </div>
      </article>
    </div>

    <AdminModal
      :open="modalOpen"
      :title="editingId ? 'Edit volunteer' : 'Add volunteer'"
      subtitle="Volunteer details are saved to Firestore and shown on the public page."
      size="max-w-2xl"
      @close="modalOpen = false"
    >
      <form class="space-y-4" @submit.prevent="save">
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="label-luxe" for="vol-name">Full name</label>
            <input id="vol-name" v-model="form.name" class="input-luxe" placeholder="e.g. Sarah Wijaya" />
          </div>
          <div>
            <label class="label-luxe" for="vol-role">Role / ministry</label>
            <input id="vol-role" v-model="form.role" class="input-luxe" placeholder="e.g. Worship Team" />
          </div>
          <div>
            <label class="label-luxe" for="vol-email">Email</label>
            <input id="vol-email" v-model="form.email" type="email" class="input-luxe" placeholder="name@email.com" />
          </div>
          <div>
            <label class="label-luxe" for="vol-phone">Phone</label>
            <input id="vol-phone" v-model="form.phone" class="input-luxe" placeholder="+62 …" />
          </div>
          <div>
            <label class="label-luxe" for="vol-joined">Serving since</label>
            <input id="vol-joined" v-model="form.joined" class="input-luxe" placeholder="e.g. 2022" />
          </div>
          <div>
            <label class="label-luxe" for="vol-status">Status</label>
            <select id="vol-status" v-model="form.status" class="input-luxe capitalize">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="label-luxe" for="vol-avatar">Initials (optional)</label>
            <input
              id="vol-avatar"
              v-model="form.avatar"
              maxlength="2"
              class="input-luxe uppercase"
              placeholder="Auto-generated from name"
            />
          </div>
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
            {{ saving ? 'Saving…' : editingId ? 'Save changes' : 'Add volunteer' }}
          </button>
        </div>
      </form>
    </AdminModal>

    <ConfirmDialog
      :open="Boolean(deleteTarget)"
      title="Remove volunteer"
      :message="`Remove “${deleteTarget?.name ?? ''}” from the volunteer list? This cannot be undone.`"
      :busy="deleting"
      @cancel="deleteTarget = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
