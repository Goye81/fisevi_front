<template>
  <div class="LevelPanel">
    <h1 class="title">¡Has conseguido subir de nivel!</h1>

    <div class="icon level">{{ currentLevel }}</div>

    <p>
      Estas en el nivel <span class="score">{{ numberFormat(currentLevel) }}</span> de
      <span class="total">{{ numberFormat(totalLevel) }}</span> niveles
    </p>

    <SimpleButton @click="emit('click')">Aceptar</SimpleButton>
  </div>
</template>

<script setup lang="ts">
import SimpleButton from '@/components/common/SimpleButton.vue'
import { numberFormat } from '@/composables/utils'

const emit = defineEmits(['click'])
defineProps({
  currentLevel: { type: Number, default: 0 },
  totalLevel: { type: Number, default: 0 },
})
</script>

<style lang="scss" scoped>
.LevelPanel {
  @include achievementPanel;
  .level {
    background-image: url('@/assets/images/icons/medal.svg');
    display: grid;
    place-items: center;
    padding-top: 3rem;
    font-size: 3rem;
    font-weight: bold;
    color: $color-neutral-lightest;
  }
  .total {
    color: $color-neutral-dark;
    font-weight: bold;
    font-size: 1.5rem;
  }
}
</style>
