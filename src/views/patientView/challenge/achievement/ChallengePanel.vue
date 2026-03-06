<template>
  <div class="ChallengePanel">
    <h1 class="title">
      <span>¡Felicidades {{ authStore.userData.firstName }}!</span>
      <span>has superado este reto.</span>
    </h1>

    <div class="icon check"></div>

    <p>
      Acabas de obtener: <span class="score">{{ numberFormat(points) }} puntos</span>
    </p>
    <p class="score total">{{ numberFormat(total) }}</p>
    <p>puntos acumulados</p>

    <SimpleButton @click="emit('click')">Aceptar</SimpleButton>
  </div>
</template>

<script setup lang="ts">
import SimpleButton from '@/components/common/SimpleButton.vue'
import { numberFormat } from '@/composables/utils'

const emit = defineEmits(['click'])
defineProps({
  total: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
})
import { useAuthStore } from '@/stores/authStore'
const authStore = useAuthStore()
</script>

<style lang="scss" scoped>
.ChallengePanel {
  @include achievementPanel;
  .check {
    background-image: url('@/assets/images/icons/check.svg');
  }
}
</style>
