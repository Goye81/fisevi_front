<template>
  <button
    class="SimpleButton"
    :class="type"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
const emit = defineEmits(['click'])
defineProps({
  type: {
    type: String,
    default: '',
    validator: (value: string) => ['', 'warning', 'danger'].includes(value),
  },
})
</script>

<style lang="scss" scoped>
.SimpleButton {
  border-radius: 2rem;
  border: none;
  padding: 0.65rem 2rem;
  cursor: pointer;
  background-color: $color-primary;
  color: $color-neutral-lightest;
  font-size: 1rem;

  &.danger {
    background-color: $color-danger;
  }

  &.warning {
    background-color: $color-warning-dark;
  }
}
</style>
