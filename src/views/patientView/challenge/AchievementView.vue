<template>
  <div class="challengeAchievementsViews">
    <ChallengePanel
      v-show="currentPanel === 'points'"
      :points="rateInfo.points"
      :total="rateInfo.totalPoints"
      @click="nextPanel"
    />
    <LevelPanel
      v-show="currentPanel === 'levels'"
      :current-level="program.current"
      :total-level="levels.length"
      @click="nextPanel"
    />
    <MedalPanel
      v-show="currentPanel === 'medals'"
      :medals="medals"
      @click="nextPanel"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import confetti from 'canvas-confetti'
import ChallengePanel from '@/views/patientView/challenge/achievement/ChallengePanel.vue'
import LevelPanel from '@/views/patientView/challenge/achievement/LevelPanel.vue'
import MedalPanel from '@/views/patientView/challenge/achievement/MedalPanel.vue'
import { getRouteParams, getUrlImage, goToRoute } from '@/composables/utils'
import { usePatientProgramStore } from '@/stores/patient/patientProgramStore'
const patientProgramStore = usePatientProgramStore()
const params = getRouteParams()

const step = ref(0)
const panels = ref([])

const levels = computed(() => patientProgramStore.levels || [])
const program = computed(
  () =>
    patientProgramStore.program || {
      current: 0,
    }
)
const rateInfo = computed(
  () =>
    patientProgramStore.rateInfo || {
      points: 0,
      totalPoints: 0,
      newLevelReached: false,
      medals: [],
    }
)

const medals = computed(() =>
  rateInfo.value.medals.map((medal) => ({
    imageUrl: getUrlImage(`@/assets/images/achievements/${medal.code}.svg`),
    name: medal.name,
    description: medal.description,
  }))
)

const currentPanel = computed(() => panels.value[step.value])

const nextPanel = () => {
  if (panels.value[step.value + 1]) {
    step.value += 1
    startConfettiAnimation()
  } else redirect()
}

const redirect = () => {
  if (program.value.isRated) {
    return goToRoute('patients_program_details', { id: params.id })
  }
  if (program.value.status === 2) {
    return goToRoute('patients_program_rating', { id: params.id })
  }
  return goToRoute('patients_program_current_level', { id: params.id })
}

const startConfettiAnimation = () => {
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.7 },
  })
}

onMounted(async () => {
  if (params.id && !isNaN(Number(params.id))) {
    await patientProgramStore.fetchPatientProgram(params.id, false)
  }

  if (rateInfo.value.points) panels.value = ['points']
  if (rateInfo.value.newLevelReached) panels.value = [...panels.value, 'levels']
  if (medals.value.length) panels.value = [...panels.value, 'medals']

  if (panels.value.length) {
    startConfettiAnimation()
  } else redirect()
})
</script>

<style lang="scss" scoped>
.challengeAchievementsViews {
  @include bodyWidth;
  display: grid;
  place-items: center;
  text-align: center;
  min-height: calc(100vh - 8rem);
}
</style>
