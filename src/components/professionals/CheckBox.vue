<template>
  <div
    class="CheckBox"
    :class="{ disabled: disabled }"
  >
    <icon
      class="icon"
      :class="{ active: innerValue }"
      :icon="innerValue ? 'fa-check-square' : 'far fa-square'"
      @click="toggleActive"
    />
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const emit = defineEmits(['update:modelValue'])
// eslint-disable-next-line vue/require-prop-types
const props = defineProps(['modelValue', 'disabled'])

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const toggleActive = () => {
  if (!props.disabled) emit('update:modelValue', !innerValue.value)
}
</script>

<style lang="scss" scoped>
.CheckBox {
  display: grid;
  grid-template-columns: 1.5rem 1fr;
  align-items: center;
  gap: 0.5rem;

  .icon {
    font-size: 1.5rem;
    color: $color-neutral-mid-dark;

    &.active {
      color: $color-primary;
    }
  }

  &.disabled {
    .icon {
      color: $color-neutral-mid-dark;
    }
  }
}
</style>
