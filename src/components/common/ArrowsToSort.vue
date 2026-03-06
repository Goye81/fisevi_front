<template>
  <button
    class="ArrowsToSort"
    @click="changeState"
  >
    <slot />

    <span
      v-show="current"
      class="arrows"
    >
      <icon
        :class="{ visible: currentState !== STATES.DESC }"
        icon="fa-solid fa-caret-up"
      />
      <icon
        :class="{ visible: currentState !== STATES.ASC }"
        icon="fa-solid fa-caret-down"
      />
    </span>
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const STATES = {
  ASC: 'asc',
  DESC: 'desc',
}

const props = defineProps({
  state: {
    type: String,
    default: 'asc',
  },
  current: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['change-state'])
const currentState = ref(props.state || STATES.ASC)

const changeState = () => {
  const index = Object.values(STATES).indexOf(currentState.value)
  currentState.value = Object.values(STATES)[index + 1] || STATES.ASC

  emit('change-state', currentState.value)
}
</script>

<style scoped lang="scss">
.ArrowsToSort {
  all: unset;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;

  &:hover {
    cursor: pointer;
  }

  .arrows {
    display: flex;
    gap: 2px;
    color: $color-neutral-mid-darker;

    .fa-caret-up,
    .fa-caret-down {
      &:not(.visible) {
        display: none;
      }
    }
  }
}
</style>
