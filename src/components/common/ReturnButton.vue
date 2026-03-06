<template>
  <div class="ReturnButton">
    <BaseButton
      class="back"
      type="quaternary"
      @click="emit('click')"
    >
      <img
        class="icon"
        src="@/assets/images/icons/back.svg"
        alt="back"
      />
      <span>{{ text }}</span>
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'

const emit = defineEmits(['click'])

defineProps({
  text: {
    type: String,
    default: 'Volver',
  },
})
</script>

<style scoped lang="scss">
.ReturnButton {
  .icon {
    width: 20px;
  }

  span {
    color: #ee7c7c !important;
  }
}
</style>
