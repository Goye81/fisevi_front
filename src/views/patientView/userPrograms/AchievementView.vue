<template>
  <div class="userProgramsAchievementViews">
    <div class="content">
      <h1>
        <span>¡Enhorabuena {{ authStore.userData.firstName }}!</span>
        <span class="title-desc">Has completado todo el programa</span>
      </h1>
      <p class="score">{{ numberFormat(totalPoints) }}</p>
      <p>puntos acumulados</p>
      <div class="trophy"></div>
      <SimpleButton @click="redirect">Terminar</SimpleButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import confetti from 'canvas-confetti'
import { numberFormat, goToRoute } from '@/composables/utils'
import { useAuthStore } from '@/stores/authStore'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { onMounted } from 'vue'

const authStore = useAuthStore()
const props = defineProps({
  programId: { type: Number, default: 0 },
  totalPoints: { type: Number, default: 0 },
})

const redirect = () => {
  if (props.programId) goToRoute('patients_program_details', { id: props.programId })
  else goToRoute('patients_program_list')
}

onMounted(() => {
  confetti({
    particleCount: 150,
    spread: 180,
    origin: { y: 0.7 },
  })
})
</script>

<style lang="scss" scoped>
.userProgramsAchievementViews {
  background-image: url('@/assets/images/icons/Confetti.svg'), var(--bg-banner-gradient);
  background-repeat: repeat-x, no-repeat;
  background-position:
    0 9rem,
    center;
  width: 100vw;
  min-height: calc(100vh - 7.3rem);

  .content {
    @include bodyWidth;
    padding: 2rem 1rem;
    text-align: center;

    h1 {
      display: flex;
      flex-direction: column;
      line-height: 3.5rem;
      color: $color-primary;
      font-size: 2.5rem;

      .title-desc {
        font-size: 2rem;
        font-weight: normal;
      }
    }

    p {
      margin: 0 auto;
      font-size: 1.6rem;
      color: $color-neutral-lightest;

      &.score {
        font-size: 2.5rem;
        font-weight: bold;
        margin: 2rem auto 0;
      }
    }

    .trophy {
      background-image: url('@/assets/images/icons/trophy.svg');
      background-repeat: no-repeat;
      background-size: contain;
      width: 30rem;
      aspect-ratio: 1;
      margin: -2rem auto 0;

      @media (max-width: $md + 'px') {
        width: 15rem;
      }
    }
  }
}
</style>
