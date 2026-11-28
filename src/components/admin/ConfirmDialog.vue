<script setup>
import AdminModal from '@/components/admin/AdminModal.vue'

defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: 'Delete item' },
  message: { type: String, default: 'This action cannot be undone.' },
  busy: { type: Boolean, default: false },
})

defineEmits(['confirm', 'cancel'])
</script>

<template>
  <AdminModal :open="open" :title="title" size="max-w-md" @close="$emit('cancel')">
    <p class="text-sm leading-relaxed text-navy-600">{{ message }}</p>
    <div class="mt-6 flex justify-end gap-3">
      <button type="button" class="btn-outline" :disabled="busy" @click="$emit('cancel')">Cancel</button>
      <button type="button" class="btn-danger" :disabled="busy" @click="$emit('confirm')">
        {{ busy ? 'Deleting…' : 'Delete' }}
      </button>
    </div>
  </AdminModal>
</template>
