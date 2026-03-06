<template>
  <div class="SimpleTextArea">
    <label :for="idTextArea">{{ label }}</label>
    <textarea
      :id="idTextArea"
      v-model="innerValue"
      :readonly="readOnly"
      :disabled="readOnly"
      :rows="rows"
      :maxlength="maxlength"
      :class="{ disabled: $attrs.disabled }"
    />
    <p
      v-show="error.length"
      class="help-message"
    >
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  name: { type: String, default: '' },
  rows: { type: Number, default: 5 },
  label: { type: String, default: '' },
  modelValue: { type: String, default: '' },
  readOnly: { type: Boolean, default: false },
  error: { type: String, default: '' },
  maxlength: { type: String, default: '' },
})

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const idTextArea = computed(() => `SimpleTextArea_${props.name}`)
</script>

<style lang="scss" scoped>
.SimpleTextArea {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  label {
    font-weight: normal;
    user-select: none;
  }

  textarea {
    outline: none;
    border: 1px solid $color-neutral-mid;
    border-radius: 0.3rem;
    padding: 1rem;
    background-color: #fff;
    box-shadow: $shadow-xs;
    resize: none;
    font-size: 1rem;
    font-family: Arial, Helvetica, sans-serif;
    &.disabled {
      background-color: hsl(0, 0%, 95%);
    }
  }

  .help-message {
    @include helpMessage;
  }
}
</style>
