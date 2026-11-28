<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { sanitizeRichText } from '@/utils/richText'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Write a description…' },
  id: { type: String, default: undefined },
})

const emit = defineEmits(['update:modelValue'])
const editor = ref(null)

const syncContent = async () => {
  await nextTick()
  if (!editor.value || document.activeElement === editor.value) return
  const safeContent = sanitizeRichText(props.modelValue)
  if (editor.value.innerHTML !== safeContent) editor.value.innerHTML = safeContent
}

const emitContent = () => {
  emit('update:modelValue', sanitizeRichText(editor.value?.innerHTML ?? ''))
}

const applyCommand = (command) => {
  editor.value?.focus()
  document.execCommand(command, false)
  emitContent()
}

watch(() => props.modelValue, syncContent)
onMounted(syncContent)
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-royal-100 bg-white shadow-sm transition focus-within:border-royal-300 focus-within:ring-4 focus-within:ring-royal-100">
    <div class="flex flex-wrap items-center gap-1 border-b border-royal-100 bg-navy-50/70 p-2" role="toolbar" aria-label="Description formatting">
      <button type="button" title="Bold" aria-label="Bold" class="rich-toolbar-button font-bold" @mousedown.prevent @click="applyCommand('bold')">B</button>
      <button type="button" title="Italic" aria-label="Italic" class="rich-toolbar-button font-serif italic" @mousedown.prevent @click="applyCommand('italic')">I</button>
      <button type="button" title="Underline" aria-label="Underline" class="rich-toolbar-button underline" @mousedown.prevent @click="applyCommand('underline')">U</button>
      <span class="mx-1 h-6 w-px bg-royal-100"></span>
      <button type="button" title="Bulleted list" aria-label="Bulleted list" class="rich-toolbar-button text-lg leading-none" @mousedown.prevent @click="applyCommand('insertUnorderedList')">•</button>
      <button type="button" title="Numbered list" aria-label="Numbered list" class="rich-toolbar-button text-xs font-bold" @mousedown.prevent @click="applyCommand('insertOrderedList')">1.</button>
    </div>
    <div
      ref="editor"
      :id="id"
      class="rich-text-editor min-h-36 px-4 py-3 text-sm leading-relaxed text-navy-800 outline-none"
      contenteditable="true"
      role="textbox"
      aria-multiline="true"
      :data-placeholder="placeholder"
      @input="emitContent"
    ></div>
  </div>
</template>

<style scoped>
.rich-toolbar-button {
  @apply flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-sm text-royal-800 transition-colors hover:bg-white hover:text-royal-950 focus-visible:bg-white;
}

.rich-text-editor:empty::before {
  content: attr(data-placeholder);
  color: #94a3b8;
  pointer-events: none;
}

.rich-text-editor :deep(ul) {
  list-style: disc;
  padding-left: 1.5rem;
}

.rich-text-editor :deep(ol) {
  list-style: decimal;
  padding-left: 1.5rem;
}

.rich-text-editor :deep(li) {
  padding-left: 0.2rem;
}
</style>
