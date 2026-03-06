<template>
  <div class="FormTab3">
    <div class="file">
      <BaseInputFile
        v-model="innerValue"
        label="PDF:"
        name="exercisePdf"
        accept="application/pdf"
        :file-preview="preview"
        :disabled="readOnly"
        @preview="showModal"
      />
    </div>

    <slot name="error" />

    <Modal
      v-show="openModal"
      size="xl"
      :modal-header="true"
      @close="closeModal"
    >
      <iframe
        v-if="iframeSrc.length"
        :src="iframeSrc + '#toolbar=0&navpanes=0'"
      ></iframe>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseInputFile from '@/components/base/BaseInputFile.vue'
import Modal from '@/components/common/Modal.vue'

import { computed } from 'vue'
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  modelValue: {
    type: Object,
    default: null,
  },
  preview: {
    type: Object,
    default: null,
  },
  readOnly: { type: Boolean, default: false },
})

const openModal = ref(false)
const iframeSrc = ref('')

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const showModal = (data) => {
  openModal.value = true
  iframeSrc.value = data
}
const closeModal = () => {
  openModal.value = false
}
</script>

<style lang="scss" scoped>
.FormTab3 {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem;

  .file {
    display: grid;
    justify-items: flex-start;

    .BaseInputFile {
      max-width: 500px;
      margin-bottom: $spacing-2xs;
    }
  }

  @include modalPreview;
}
</style>
