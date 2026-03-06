<template>
  <div class="FormTab1">
    <BaseInputThumbnail
      name="videoThumbnail"
      accept="video/*"
      @update:model-value="(data) => setFileSelected(data)"
    />
  </div>
</template>

<script setup lang="ts">
import BaseInputThumbnail from '@/components/base/BaseInputThumbnail.vue'
import { computed } from 'vue'
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },
})
const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})
const setFileSelected = (data) => {
  innerValue.value = data
}
</script>

<style lang="scss" scoped>
.FormTab1 {
  padding: 2rem;
}
</style>
