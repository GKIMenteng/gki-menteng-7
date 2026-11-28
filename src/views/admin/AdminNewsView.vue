<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import AdminModal from '@/components/admin/AdminModal.vue'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'
import { useChurchStore } from '@/stores/church'
import { prepareGoogleDriveUpload, uploadNewsletterPdf } from '@/services/googleDrive'
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  NewspaperIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/vue/24/outline'

const church = useChurchStore()
const categories = ['Information', 'Newsletter']

const modalOpen = ref(false)
const editingId = ref(null)
const saving = ref(false)
const formError = ref('')
const message = ref('')

const deleteTarget = ref(null)
const deleting = ref(false)
const selectedPdf = ref(null)
const newsletterPdf = ref(null)

const form = reactive({
  title: '',
  excerpt: '',
  category: 'Information',
  date: '',
  author: '',
  image: '',
  featured: false,
})

const isNewsletter = computed(() => form.category === 'Newsletter')

onMounted(() => prepareGoogleDriveUpload().catch(() => {}))

const resetForm = () => {
  Object.assign(form, {
    title: '',
    excerpt: '',
    category: 'Information',
    date: '',
    author: '',
    image: '',
    featured: false,
  })
  selectedPdf.value = null
  newsletterPdf.value = null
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
    excerpt: item.excerpt ?? '',
    category: categories.includes(item.category) ? item.category : 'Information',
    date: item.date ?? '',
    author: item.author ?? '',
    image: item.image ?? '',
    featured: Boolean(item.featured),
  })
  selectedPdf.value = null
  newsletterPdf.value = item.pdf ?? null
  formError.value = ''
  modalOpen.value = true
}

const onPdfChange = (event) => {
  const file = event.target.files?.[0] ?? null
  formError.value = ''
  selectedPdf.value = file
  if (!file) return

  if (!file.name.toLowerCase().endsWith('.pdf') || (file.type && file.type !== 'application/pdf')) {
    selectedPdf.value = null
    formError.value = 'Choose a PDF file.'
  } else if (file.size > 25 * 1024 * 1024) {
    selectedPdf.value = null
    formError.value = 'PDF files must be 25 MB or smaller.'
  }
}

const save = async () => {
  if (!form.title.trim()) {
    formError.value = 'Please enter a title.'
    return
  }
  if (!form.date) {
    formError.value = 'Please choose a date.'
    return
  }
  if (!categories.includes(form.category)) {
    formError.value = 'Choose Information or Newsletter.'
    return
  }
  if (isNewsletter.value && !selectedPdf.value && !newsletterPdf.value) {
    formError.value = 'Upload a PDF for this newsletter.'
    return
  }

  saving.value = true
  formError.value = ''
  message.value = ''

  try {
    let pdf = newsletterPdf.value
    if (isNewsletter.value && selectedPdf.value) {
      pdf = await uploadNewsletterPdf(selectedPdf.value)
    }

    const payload = {
      title: form.title.trim(),
      excerpt: isNewsletter.value ? '' : form.excerpt.trim(),
      category: form.category,
      date: form.date,
      author: form.author.trim() || 'Church Admin',
      image: form.image.trim(),
      featured: form.featured,
      pdf: isNewsletter.value ? pdf : null,
    }

    if (editingId.value) {
      await church.updateNews(editingId.value, payload)
      message.value = 'News article updated.'
    } else {
      await church.createNews(payload)
      message.value = 'News article published.'
    }
    modalOpen.value = false
  } catch (err) {
    formError.value = err?.message || 'Unable to save this article.'
  } finally {
    saving.value = false
  }
}

const confirmDelete = async () => {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await church.deleteNews(deleteTarget.value.id)
    message.value = 'News article deleted.'
    deleteTarget.value = null
  } catch (err) {
    message.value = ''
    formError.value = err?.message || 'Unable to delete this article.'
  } finally {
    deleting.value = false
  }
}

const formatDate = (value) => {
  if (!value) return 'No date'
  return new Date(`${value}T00:00`).toLocaleDateString('en-US', {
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
        <h1 class="mt-2 font-serif text-3xl font-bold text-royal-900 md:text-4xl">News</h1>
        <p class="mt-2 text-navy-600">Publish announcements and stories for the church family.</p>
      </div>
      <button class="btn-gold flex-shrink-0" @click="openCreate">
        <PlusIcon class="h-4 w-4" /> Add article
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
      v-if="!church.news.length"
      class="admin-panel flex flex-col items-center justify-center py-16 text-center"
    >
      <NewspaperIcon class="mb-3 h-12 w-12 text-royal-200" />
      <p class="font-serif text-lg font-bold text-royal-900">No news articles yet</p>
      <p class="mt-1 max-w-md text-sm text-navy-500">
        Add your first article, or import the starter content from the dashboard. The public site currently shows the
        built-in starter articles.
      </p>
      <button class="btn-gold mt-5" @click="openCreate">
        <PlusIcon class="h-4 w-4" /> Add article
      </button>
    </div>

    <div v-else class="space-y-4">
      <article
        v-for="item in church.news"
        :key="item.id"
        class="admin-panel flex flex-col gap-4 sm:flex-row sm:items-center"
      >
        <img
          v-if="item.image"
          :src="item.image"
          :alt="item.title"
          class="h-24 w-full rounded-xl object-cover sm:h-20 sm:w-28"
        />
        <div class="min-w-0 flex-1">
          <div class="mb-1 flex flex-wrap items-center gap-2">
            <span class="rounded-full bg-gold-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-700">
              {{ item.category || 'News' }}
            </span>
            <span v-if="item.category === 'Newsletter' && item.pdf?.name" class="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              PDF attached
            </span>
            <span
              v-if="item.featured"
              class="rounded-full bg-royal-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-royal-700"
            >
              Featured
            </span>
          </div>
          <h2 class="truncate font-serif text-lg font-bold text-royal-900">{{ item.title }}</h2>
          <p class="mt-0.5 text-xs text-navy-500">
            {{ formatDate(item.date) }}<span v-if="item.author"> · {{ item.author }}</span>
          </p>
        </div>
        <div class="flex flex-shrink-0 gap-2">
          <button class="btn-outline !px-3 !py-2" aria-label="Edit article" @click="openEdit(item)">
            <PencilSquareIcon class="h-4 w-4" />
          </button>
          <button class="btn-danger !px-3 !py-2" aria-label="Delete article" @click="deleteTarget = item">
            <TrashIcon class="h-4 w-4" />
          </button>
        </div>
      </article>
    </div>

    <AdminModal
      :open="modalOpen"
      :title="editingId ? 'Edit article' : 'Add article'"
      subtitle="Content is published to Firestore and appears on the public news page."
      size="max-w-2xl"
      @close="modalOpen = false"
    >
      <form class="space-y-4" @submit.prevent="save">
        <div>
          <label class="label-luxe" for="news-title">Title</label>
          <input id="news-title" v-model="form.title" class="input-luxe" placeholder="Article title" />
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="label-luxe" for="news-category">Category</label>
            <select id="news-category" v-model="form.category" class="input-luxe">
              <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
            </select>
          </div>
          <div>
            <label class="label-luxe" for="news-date">Date</label>
            <input id="news-date" v-model="form.date" type="date" class="input-luxe" />
          </div>
          <div>
            <label class="label-luxe" for="news-author">Author</label>
            <input id="news-author" v-model="form.author" class="input-luxe" placeholder="e.g. Church Council" />
          </div>
          <div class="flex items-end">
            <label class="flex cursor-pointer items-center gap-2 pb-2.5 text-sm font-medium text-navy-700">
              <input
                v-model="form.featured"
                type="checkbox"
                class="h-4 w-4 rounded border-royal-200 accent-royal-700"
              />
              Feature on home page
            </label>
          </div>
        </div>

        <div>
          <label class="label-luxe" for="news-image">Image URL</label>
          <input id="news-image" v-model="form.image" class="input-luxe" placeholder="https://…" />
        </div>

        <div v-if="isNewsletter" class="rounded-2xl border border-royal-100 bg-navy-50/50 p-4">
          <label class="label-luxe" for="newsletter-pdf">Newsletter PDF</label>
          <input
            id="newsletter-pdf"
            type="file"
            accept="application/pdf,.pdf"
            class="input-luxe file:mr-3 file:rounded-lg file:border-0 file:bg-royal-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-royal-800"
            @change="onPdfChange"
          />
          <p class="mt-2 text-xs leading-relaxed text-navy-500">Choose a PDF up to 25 MB. It uploads to the configured Google Drive folder when you save and is shared as a public view link.</p>
          <p v-if="selectedPdf" class="mt-2 truncate text-sm font-semibold text-royal-800">New file: {{ selectedPdf.name }}</p>
          <p v-else-if="newsletterPdf" class="mt-2 flex flex-wrap items-center gap-2 text-sm text-navy-600">
            Current PDF: <a :href="newsletterPdf.url" target="_blank" rel="noopener noreferrer" class="truncate font-semibold text-royal-700 underline underline-offset-2">{{ newsletterPdf.name }}</a>
          </p>
        </div>

        <div v-else>
          <label class="label-luxe" for="news-excerpt">Excerpt</label>
          <textarea
            id="news-excerpt"
            v-model="form.excerpt"
            rows="4"
            class="input-luxe"
            placeholder="A short summary shown on the news card."
          ></textarea>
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
            {{ saving ? (isNewsletter && selectedPdf ? 'Uploading PDF…' : 'Saving…') : editingId ? 'Save changes' : 'Publish article' }}
          </button>
        </div>
      </form>
    </AdminModal>

    <ConfirmDialog
      :open="Boolean(deleteTarget)"
      title="Delete article"
      :message="`Delete “${deleteTarget?.title ?? ''}”? This cannot be undone.`"
      :busy="deleting"
      @cancel="deleteTarget = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
