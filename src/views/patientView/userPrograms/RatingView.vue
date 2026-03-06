<template>
  <AchievementView
    v-if="page === 1"
    :total-points="totalPoints"
    :program-id="program.id"
  />
  <div
    v-else
    class="challengeRatingView"
  >
    <ReturnText @click="goToRoute('patients_program_list')" />
    <h1>Valora tu experiencia</h1>
    <SmileRating
      v-model="ratingData.Q1"
      label="¿Qué te ha parecido el programa de ejercicios?"
    />
    <SmileRating
      v-model="ratingData.Q2"
      label="¿Te gusta la experiencia que ofrece la plataforma?"
    />
    <SimpleTextArea
      v-model="ratingData.Q3"
      label="¿Cómo mejorarías la experiencia?"
      maxlength="250"
    />
    <SimpleButton @click="sendRating">Enviar</SimpleButton>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import ReturnText from '@/components/professionals/ReturnText.vue'
import SmileRating from '@/components/professionals/SmileRating.vue'
import SimpleTextArea from '@/components/base/SimpleTextArea.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import AchievementView from '@/views/patientView/userPrograms/AchievementView.vue'
import { getRouteParams, goToRoute } from '@/composables/utils'
import { usePatientProgramStore } from '@/stores/patient/patientProgramStore'
const { sendProgramRating } = usePatientProgramStore()
const patientProgramStore = usePatientProgramStore()
const params = getRouteParams()

const totalPoints = ref(0)
const page = ref(0)

const program = computed(() => patientProgramStore.program)

const sendRating = async () => {
  const response = await sendProgramRating(program.value.id, ratingData.value)
  if (response.ratingId) {
    if (response.totalPoints) {
      totalPoints.value = response.totalPoints
      page.value = 1
    } else {
      goToRoute('patients_program_details', { id: program.value.id })
    }
  }
}

const ratingData = ref({
  Q1: 3,
  Q2: 3,
  Q3: '',
})

onMounted(async () => {
  const patientProgramId = params.id
  await patientProgramStore.fetchPatientProgram(Number(patientProgramId), false)

  if (program.value.isRated) {
    goToRoute('patients_program_details', { id: params.id })
  }
})
</script>

<style lang="scss" scoped>
.challengeRatingView {
  @include bodyWidth;

  max-width: 600px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 2rem 1rem;

  h1,
  p {
    margin: auto;
  }

  .SimpleButton {
    align-self: center;
  }
}
</style>
