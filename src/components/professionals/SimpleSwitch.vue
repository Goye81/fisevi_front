<template>
  <div
    class="SimpleSwitch"
    :class="{ disabled }"
  >
    <p class="label">{{ label }}</p>
    <div class="switchOptions">
      <button
        class="option positive"
        :class="{ active: innerValue }"
        :disabled="disabled"
        @click="innerValue = true"
      >
        {{ options[0] }}
      </button>

      <button
        class="option negative"
        :class="{ active: !innerValue }"
        :disabled="disabled"
        @click="innerValue = false"
      >
        {{ options[1] }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  options: {
    type: Array,
    default: () => ['Activo', 'Inactivo'],
  },
  label: {
    type: String,
    default: '',
  },
  modelValue: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})
</script>

<style lang="scss" scoped>
.SimpleSwitch {
  .label {
    margin: 0 0 0.5rem;
  }

  .switchOptions {
    display: grid;
    grid-template-columns: 1fr 1fr;

    .option {
      padding: 0.5rem 1rem;
      border: 1px solid;
      cursor: pointer;
      color: $color-neutral-dark;
      background-color: $color-neutral-mid;
      font-size: 1rem;

      &.positive {
        border-radius: 0.5rem 0 0 0.5rem;
      }

      &.negative {
        border-radius: 0 0.5rem 0.5rem 0;
      }

      &.active {
        color: $color-primary-dark;
        background-color: $color-primary-lightest;
      }
    }
  }

  &.disabled {
    .option {
      background-color: hsl(0, 0%, 95%);
      cursor: initial;

      &.active {
        background-color: $color-primary-lightest;
      }
    }
  }
}
</style>
