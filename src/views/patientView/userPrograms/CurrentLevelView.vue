<template>
  <div class="userProgramsCurrentLevelView">
    <CurrentLevelPreview
      v-if="levelSelected"
      :level="levelSelected"
      @close="closeProgress"
      @next_level="nextLevel"
    />
    <template v-else>
      <ReturnButton />
      <h1 class="title">Tu nivel actual</h1>

      <div class="icon level">{{ currentLevel }}</div>

      <p class="level-text">
        Estas en el nivel <span class="score">{{ currentLevel }}</span> de
        <span class="total">{{ totalLevel }}</span> niveles
      </p>

      <div v-show="program.totalPoints">
        <p class="score">{{ program.totalPoints }}</p>
        <p>puntos acumulados</p>
      </div>

      <div
        v-if="totalLevel"
        class="roadMap"
      >
        <div
          class="dot fullsize completed"
          :class="{ completed: levels[0].isRated }"
        >
          <span class="number">1</span>
          <Avatar
            v-if="1 === currentLevel"
            size="m"
            :image="imageUrl"
            :name="userName"
            :avatar-id="Number(avatarId)"
          />
        </div>
        <div
          v-if="currentLevel > 3"
          class="dot"
        ></div>
        <div
          v-if="currentLevel > 3"
          class="dot"
        ></div>
        <div
          v-if="currentLevel > 3"
          class="dot"
        ></div>
        <div
          v-for="(level, i) in nearestLevels.levels"
          :key="'dot' + i"
          :class="{ completed: i < 2 }"
          class="dot fullsize"
        >
          <span>
            {{ nearestLevels.min + i }}
          </span>
          <Avatar
            v-if="nearestLevels.min + i === currentLevel"
            size="m"
            :image="imageUrl"
            :name="userName"
            :avatar-id="Number(avatarId)"
          />
        </div>
        <div
          v-if="totalLevel - 2 > currentLevel"
          class="dot"
        ></div>
        <div
          v-if="totalLevel - 2 > currentLevel"
          class="dot"
        ></div>
        <div
          v-if="totalLevel - 2 > currentLevel"
          class="dot"
        ></div>
        <div
          v-if="totalLevel > 1"
          class="dot fullsize"
          :class="{ completed: totalLevel === currentLevel }"
        >
          <span class="number">{{ totalLevel }}</span>
          <Avatar
            v-if="totalLevel === currentLevel"
            size="m"
            :image="imageUrl"
            :name="userName"
            :avatar-id="Number(avatarId)"
          />
        </div>
        <div class="dot fullsize trophyContainer">
          <div class="trophy"></div>
        </div>
      </div>

      <SimpleButton @click="goToNextChallenge">Iniciar reto</SimpleButton>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import ReturnButton from '@/components/common/ReturnButton.vue'
import Avatar from '@/components/common/Avatar.vue'
import { useAuthStore } from '@/stores/authStore'
import { usePatientProgramStore } from '@/stores/patient/patientProgramStore'
import { getRouteParams, goToRoute } from '@/composables/utils'
import CurrentLevelPreview from '@/components/patients/CurrentLevelPreview.vue'

const authStore = useAuthStore()
const patientProgramStore = usePatientProgramStore()
const params = getRouteParams()

const levelSelected = ref(null)

const program = computed(() => patientProgramStore.program || {})
const levels = computed(() => patientProgramStore.levels || [])
const totalLevel = computed(() => levels.value.length)
const currentLevel = computed(() => program.value?.current || 1)
const imageUrl = computed(
  () => `@/assets/images/avatars/${(authStore.userData.avatarId || 1).toString().padStart(2, '0')}.svg`
)
const userName = computed(() => authStore.userData.shortName || '')
const avatarId = computed(() => authStore.userData.avatarId || 1)

const nearestLevels = computed(() => {
  let min = Math.max(currentLevel.value - 1, 2)
  let max = Math.min(currentLevel.value + 2, totalLevel.value)

  if (currentLevel.value < 2) max = Math.min(currentLevel.value + 3, totalLevel.value)
  if (currentLevel.value > totalLevel.value - 1) min = Math.max(currentLevel.value - 2, 2)

  return {
    min,
    levels: (levels.value || []).slice(min, max),
  }
})

const goToNextChallenge = () => {
  levelSelected.value = levels.value[currentLevel.value - 1]
}

const nextLevel = () => {
  if (patientProgramStore.program?.current) {
    patientProgramStore.program.current += 1
  }
  closeProgress()
}

const closeProgress = () => {
  levelSelected.value = null
}

const redirect = () => {
  if (program.value.isRated) {
    return goToRoute('patients_program_details', { id: params.id })
  }
  if (levels.value[currentLevel.value - 1].isRated) {
    return goToRoute('patients_program_rating', { id: params.id })
  }
}

onMounted(async () => {
  if (params.id && !isNaN(Number(params.id))) {
    await patientProgramStore.fetchPatientProgram(params.id)
    if (program.value.status > 1) redirect()
  }
})
</script>

<style lang="scss" scoped>
.userProgramsCurrentLevelView {
  @include achievementPanel;
  text-align: center;

  .ReturnButton {
    display: grid;
    place-items: center;
    margin-top: 2rem;
  }

  .level {
    background-image: url('@/assets/images/icons/medal.svg');
    display: grid;
    place-items: center;
    padding-top: 3rem;
    font-size: 3rem;
    font-weight: bold;
    color: $color-neutral-lightest;
  }

  .level-text {
    padding-bottom: 1rem;
  }

  .total {
    color: $color-neutral-dark;
    font-weight: bold;
    font-size: 1.5rem;
  }

  .roadMap {
    display: flex;
    gap: 1rem;
    justify-content: center;
    align-items: center;
    margin: 5rem auto 0;

    .dot {
      position: relative;
      width: clamp(3rem, 100%, 5rem);
      aspect-ratio: 1.6;
      border-radius: 100%;
      display: grid;
      place-items: center;
      font-weight: bold;
      z-index: 0;
      filter: grayscale(1);
      color: #e1f5fe;
      user-select: none;

      &:after,
      &:before {
        content: ' ';
        position: absolute;
        border-radius: 100%;
        width: 100%;
        height: 100%;
        z-index: -1;
      }

      &:after {
        background-image: linear-gradient(45deg, #03a9f4, #26c6da, #b3e5fc);
      }

      &:before {
        background-image: linear-gradient(90deg, #5e35b1, #7e57c2);
        top: 0.3rem;
        box-shadow: 0 25px 0 0 hsla(257, 94%, 73%, 0.3);
      }

      &.completed {
        filter: none;
      }

      &:not(&.fullsize) {
        width: 0.5rem;
        height: 0.5rem;
        overflow: hidden;
        filter: grayscale(1);

        span {
          display: none;
        }

        &:after {
          background-image: linear-gradient(45deg, #03a9f4, #b3e5fc);
        }

        &:before {
          display: none;
        }
      }

      &.trophyContainer {
        filter: none;

        &:after,
        &:before {
          filter: grayscale(1);
        }
      }

      .number {
        font-weight: 900;
        font-size: 1.2rem;
        opacity: 0.8;
      }
    }

    .trophy {
      background-image: url('@/assets/images/icons/trophy2.svg');
      background-repeat: no-repeat;
      background-size: contain;
      width: 200%;
      bottom: -25%;
      right: -65%;
      aspect-ratio: 1;
      position: absolute;
    }

    .Avatar {
      position: absolute;
      bottom: 2.5rem;
      --size: 90px;
    }

    @media #{$breakpoint-sm-max} {
      transform: scale(0.8);

      .Avatar {
        transform: scale(0.8);
        bottom: 1rem;
      }
    }
  }

  :deep(.Modal) {
    max-height: initial !important;

    & .content {
      overflow: auto;
      padding-bottom: 6rem;
    }

    & .content .body {
      overflow: visible;
    }
  }
}
</style>
