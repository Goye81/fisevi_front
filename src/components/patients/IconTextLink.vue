<template>
  <div
    class="IconTextLink"
    @click="emit('click')"
  >
    <FontAwesomeIcon
      class="icon"
      :icon="icon"
    />
    <span>{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const emit = defineEmits(['click'])
defineProps({
  icon: { type: String, default: '' },
  text: { type: String, default: '' },
})
</script>

<style lang="scss" scoped>
.IconTextLink {
  display: flex;
  gap: 0.7rem;
  align-items: center;
  color: $color-primary;
  font-size: 1.1rem;
  cursor: pointer;
  width: fit-content;

  .icon {
    font-size: 1.3rem;
    width: 1.2rem;
    text-align: center;
  }

  span {
    text-decoration: underline;
  }
}
</style>
