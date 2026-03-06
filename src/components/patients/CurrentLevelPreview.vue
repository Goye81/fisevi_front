<template>
  <div class="CurrentLevelPreview">
    <div class="header">
      <ReturnButton
        text="Salir"
        @click="emit('close')"
      />
      <ProgressBar :progress="progress" />
      <p class="title">{{ activeStep.title }}</p>
    </div>
    <div
      v-if="activeStep?.value?.length"
      :key="'step' + currentStep"
      class="contentPreview"
    >
      <iframe
        v-if="activeStep.type === 'pdf'"
        :src="activeStep.value + '#toolbar=0&navpanes=0'"
      ></iframe>
      <YouTube
        v-if="activeStep.type === 'you'"
        :src="activeStep.value"
        width="720"
        height="460"
        class="YouTube"
      />
      <RatingForm
        v-if="activeStep.type === 'rating'"
        @submit="sendRating"
      />
    </div>
    <div
      v-if="activeStep.type !== 'rating'"
      class="buttonContainer"
    >
      <SimpleButton @click="nextStep">Continuar</SimpleButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import YouTube from 'vue3-youtube'
import ProgressBar from '@/components/common/ProgressBar.vue'
import { blobToUrl, getRouteParams, getServerFile, goToRoute } from '@/composables/utils'
import ReturnButton from '@/components/common/ReturnButton.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import RatingForm from '@/components/challenge/RatingForm.vue'
import { usePatientProgramStore } from '@/stores/patient/patientProgramStore'
const patientProgramStore = usePatientProgramStore()
const params = getRouteParams()

const emit = defineEmits(['close', 'next_level'])
const props = defineProps({
  level: { type: Object, default: () => ({}) },
})

const currentStep = ref(0)
const steps = ref([])

const currentLevel = computed(() => patientProgramStore.currentLevel || { sessionId: 0 })
const timeStart = computed(() => patientProgramStore.currentSession?.startedAt)
const rateInfo = computed(() => patientProgramStore.rateInfo || { points: 0, medals: [] })
const exercises = computed(() => props.level.exercises || [])
const progress = computed(() => {
  return Math.min(Math.ceil(((currentStep.value + 1) * 100) / (steps.value.length + 1)), 100)
})
const activeStep = computed(() => steps.value[currentStep.value] || {})

const nextStep = () => {
  currentStep.value += 1
  if (activeStep.value.exerciseId && !timeStart.value) patientProgramStore.startSession()
  if (activeStep.value.type === 'rating') {
    patientProgramStore.finishSession()
    patientProgramStore.sendLevelSession(props.level.id)
  }
  if (!activeStep.value.type) emit('close')
}

const sendRating = async (formData: any) => {
  await patientProgramStore.sendRating(formData)
  if (rateInfo.value.points || rateInfo.value.medals?.length) {
    goToRoute('patients_challenge_achievement', { id: params.id })
  } else if (rateInfo.value.newLevelReached) {
    emit('next_level')
  } else {
    emit('close')
  }
}

onMounted(async () => {
  steps.value = []
  currentStep.value = 0
  if (props.level.fileId) {
    const file = await getServerFile(props.level.fileId)
    steps.value = [
      {
        title: 'Explicación del reto',
        type: 'pdf',
        value: file ? blobToUrl(file) : '',
      },
    ]
  }

  patientProgramStore.openRating(props.level.id)

  const exerciseList = await Promise.all(
    exercises.value.map(async (exercise) => {
      let value = undefined
      if (exercise.type === 'pdf') {
        const file = await getServerFile(exercise.pdfFile.id)
        value = file ? blobToUrl(file) : ''
      }
      if (exercise.type === 'you') {
        value = exercise.videoId
      }

      return {
        exerciseId: exercise.id,
        title: exercise.name,
        type: exercise.type,
        value,
      }
    })
  )

  steps.value = [...steps.value, ...exerciseList]

  if (currentLevel.value.sessionId || true) {
    steps.value = [
      ...steps.value,
      {
        title: 'Valora este reto',
        type: 'rating',
        value: '-',
      },
    ]
  }

  patientProgramStore.startSession()
})
</script>

<style lang="scss" scoped>
.CurrentLevelPreview {
  padding-bottom: 3rem;
  .header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 1.5rem 1rem;

    .title {
      font-size: $font-size-2xl;
      font-weight: bold;
      margin: 1.5rem auto 0;
    }

    .ProgressBar {
      max-width: 400px;
    }
  }

  iframe {
    border: none;
    width: 100%;
    min-height: 100vh;
  }

  .YouTube {
    width: clamp(300px, 100%, 1200px) !important;
    aspect-ratio: 16 / 9;
    margin: 0 auto 2rem;
  }
}
</style>
