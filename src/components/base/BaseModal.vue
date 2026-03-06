<template>
  <div
    class="BaseModal"
    :class="{ show: innerValue }"
    @click="handleClick"
  >
    <div
      class="modal"
      :class="props.size"
    >
      <div class="header">
        <span>{{ props.title }}</span>
        <icon
          class="closeButton"
          icon="fa-times"
          @click="innerValue = false"
        />
      </div>
      <div
        class="body"
        :style="{ padding: props.padding }"
      >
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const emit = defineEmits(['update:modelValue'])

const props = defineProps({
  title: { type: String, default: '' },
  size: { type: String, default: '' },
  padding: { type: String, default: '1rem' },
  hideOnOutside: { type: Boolean, default: false },
  modelValue: { type: Boolean, default: true },
})

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const handleClick = ($event) => {
  if (!props.hideOnOutside) return
  if ($event.target.className === 'BaseModal show') {
    innerValue.value = false
  }
}
</script>

<style lang="scss" scoped>
.BaseModal {
  position: fixed;
  $spacing: 0px;
  top: $spacing;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0 2rem;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 20;
  display: none;
  place-items: center;
  overflow: hidden;
  max-height: calc(100vh - #{$spacing});
  backdrop-filter: blur(3px) grayscale(0.6);

  &.show {
    display: grid !important;
    place-items: center;
  }

  .modal {
    display: grid;
    grid-template-rows: auto 1fr;
    grid-template-areas: 'header' 'body';
    max-width: 740px;
    width: 90vw;
    height: auto;
    margin: 0 auto;
    border-radius: 6px;
    background: #fff;
    box-shadow:
      0 15px 25px hsla(0, 0%, 0%, 0.15),
      0 5px 10px hsla(0, 0%, 0%, 0.5);
    max-height: 90vh;
    overflow-y: hidden;

    &.sm {
      width: clamp(250px, 100%, 600px);
    }

    &.md {
      width: clamp(340px, 100%, 900px);
    }

    .header {
      border-radius: 0.3rem 0.3rem 0 0;
      background-color: #d9e0e8;
      padding: 0.5rem 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 500;
      user-select: none;

      .closeButton {
        background-color: white;
        padding: 0.25rem 0.4rem;
        border-radius: 100%;
        color: $color-danger;
        border: 1px solid $color-danger;
        cursor: pointer;
      }
    }

    .body {
      max-height: calc(90vh - 2rem);
      overflow-y: auto;
    }
  }
}
</style>
