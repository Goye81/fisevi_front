<template>
  <div
    class="InputReadOnly"
    :class="{ link: allowPreview }"
  >
    <icon
      v-if="allowPreview"
      class="icon"
      icon="fa-eye"
      @click="emit('click')"
    />
    <span @click="emit('click')">{{ value }}</span>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['click'])
defineProps({
  value: {
    type: String,
    default: '',
  },
  allowPreview: {
    type: Boolean,
    default: false,
  },
})
</script>

<style lang="scss" scoped>
.InputReadOnly {
  @include formInput;
  cursor: initial;
  justify-content: flex-start;
  gap: 0.5rem;
  min-height: 2.6rem;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow-x: hidden;

  &.link {
    span,
    .icon {
      cursor: pointer;
    }
  }
}
</style>
