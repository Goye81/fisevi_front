<template>
  <div class="FormTab2">
    <BaseInput
      v-model="innerValue"
      label="ID de YouTube:"
      name="youtubeID"
      example="<span>Ejemplo: https://www.youtube.com/watch?v=<b>CDHboORHl3E</b></span>"
      :error="errorMessage"
      maxlength="11"
      :disabled="readOnly"
    />

    <slot name="error" />

    <YouTube
      v-if="innerValue.length && validId.length"
      :src="innerValue"
      class="YouTube"
    />

    <div
      v-else
      class="empty-video"
    >
      - No hay ningún vídeo cargado -
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseInput from '@/components/base/BaseInput.vue'
import { defineComponent, computed } from 'vue'
import YouTube from 'vue3-youtube'
import { validURL } from '@/composables/validator'
defineComponent({ components: { YouTube } })

const emit = defineEmits(['update:modelValue'])

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  readOnly: { type: Boolean, default: false },
})

const innerValue = computed({
  get() {
    return props.modelValue || ''
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const errorMessage = computed(() => {
  if (validURL(innerValue.value))
    return 'No se admiten URL enteras, introduce sólo el identificativo del video. Por ejemplo: CDHboORHl3E'
  else return validId.value ? '' : 'Identificador no valido'
})

const validId = computed(() => (/^[A-Za-z0-9_-]{11}$/.test(`${innerValue.value}`) ? innerValue.value : ''))
</script>

<style lang="scss" scoped>
.FormTab2 {
  display: flex;
  flex-direction: column;
  gap: $spacing-s;
  padding: 2rem;

  .BaseInput {
    max-width: 500px;

    &:deep(.input) {
      width: 150px !important;
    }
  }

  .YouTube {
    width: clamp(300px, 100%, 400px) !important;
    aspect-ratio: 16 / 9;
    height: auto !important;
  }

  :deep(iframe) {
    width: clamp(300px, 100%, 400px) !important;
    aspect-ratio: 16 / 9;
    height: auto !important;
  }

  .empty-video {
    height: 225px;
    max-width: 400px;
    width: 100%;

    background-color: $color-neutral-light;
    border-radius: 5px;
    display: grid;
    place-items: center;
    font-size: $font-size-s;
    color: $color-neutral-dark;
  }
}
</style>
