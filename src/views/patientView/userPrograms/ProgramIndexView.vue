<template>
  <div
    v-if="program"
    class="ProgramIndexView"
  >
    <ProgramHeader :program="program" />

    <div class="levels">
      <LevelExercises
        v-for="(level, i) in levels"
        :key="i"
        :level="level"
        :order="i + 1"
        @open-exercise="openExercise"
        @open-rating="openRating"
      />
    </div>

    <Modal
      v-if="currentExercise"
      size="full"
      :cover-header="false"
      @close="closeExercise"
    >
      <Challenge
        :challenge="currentExercise"
        :progress="progress"
        @close="closeExercise"
        @next-exercise="loadNextExercise"
        @send-rating="sendRating"
      />
    </Modal>

    <Modal
      v-show="openModal"
      size="xl"
      :modal-header="true"
      modal-title="Explicación del reto"
      @close="closeModal"
    >
      <iframe
        v-if="iframeSrc.length"
        :src="iframeSrc + '#toolbar=0&navpanes=0'"
      ></iframe>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePatientProgramStore } from '@/stores/patient/patientProgramStore'
import ProgramHeader from '@/components/patients/ProgramHeader.vue'
import LevelExercises from '@/components/patients/LevelExercises.vue'
import Challenge from '@/components/challenge/Challenge.vue'
import Modal from '@/components/common/Modal.vue'
import { goToRoute } from '@/composables/utils'
import { ref } from 'vue'

const route = useRoute()
const patientProgramStore = usePatientProgramStore()

const openModal = ref(false)
const iframeSrc = ref('')

const program = computed(() => patientProgramStore.program)
const levels = computed(() => patientProgramStore.levels)
const currentExercise = computed(() => patientProgramStore.currentExercise)
const progress = computed(() => patientProgramStore.getProgress())

onMounted(async () => {
  const patientProgramId = route.params.id
  await patientProgramStore.fetchPatientProgram(Number(patientProgramId))

  if (program.value.status < 2) {
    goToRoute('patients_program_current_level', { id: patientProgramId })
  } else if (program.value.status === 2 && !program.value.isRated) {
    goToRoute('patients_program_rating', { id: patientProgramId })
  }
})

const openExercise = ({
  levelId,
  index,
  isFile,
  pdfFile,
}: {
  levelId: number
  index: number
  isFile: boolean
  pdfFile: string
}) => {
  if (isFile) {
    showModal(pdfFile)
  } else patientProgramStore.openExercise(levelId, index)
}

const closeExercise = () => {
  patientProgramStore.closeExercise()
}

const openRating = (levelId: number) => {
  patientProgramStore.openRating(levelId)
}

const loadNextExercise = () => {
  patientProgramStore.loadNextExercise()
}

const sendRating = async (formData: any) => {
  patientProgramStore.sendRating(formData)
}

const showModal = (data) => {
  openModal.value = true
  iframeSrc.value = data
}
const closeModal = () => {
  openModal.value = false
}
</script>

<style lang="scss" scoped>
.ProgramIndexView {
  @include bodyWidth;
  padding: $spacing-xl;

  .levels {
    display: grid;
    gap: $spacing-xl;
    margin-bottom: $spacing-xl;
  }

  @include modalPreview;
}
</style>
