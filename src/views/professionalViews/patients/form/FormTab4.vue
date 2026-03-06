<template>
  <div class="FormTab4">
    <PatientResume />
    <div class="section">
      <p class="title">Programas</p>
      <CustomTable
        name="patientsProgramTable"
        :cells="cellsConfig"
        :data="cellsData"
        @click="handlingClick"
      />
      <SimpleButton
        v-if="!readOnly"
        @click="openModal"
        >Asignar un programa
      </SimpleButton>
    </div>
    <div class="sessions">
      <p class="title">Sesiones</p>
      <Sessions
        :key="'sessions_' + sessions.length"
        :sessions="sessions"
      />
    </div>
    <PatientProgramModal v-model="showModal" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import PatientResume from '@/components/professionals/PatientResume.vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
import tableConfig from '@/json/patientsProgramsTable.json'
import SimpleButton from '@/components/common/SimpleButton.vue'
import PatientProgramModal from '@/components/modals/professionals/PatientProgramModal.vue'
import Sessions from '@/components/common/Sessions.vue'
import { goToRoute, getRouteParams, getMonday, getMonthAgoDate } from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
const store = useProfessionalStore()
const params = getRouteParams()

const cellsConfig = ref(tableConfig)
defineProps({
  readOnly: { type: Boolean, default: false },
})
const cellsData = computed(() =>
  store.patientData.programs.map((program) => ({
    id: program.id,
    name: program.programId?.name || 'Programa Asignado',
    period: `${(program.startAt || '').split('-')[0]}-${(program.finishAt || '').split('-')[0]}`,
    asignatedBy: program.professionalId?.name || '',
    details: program,
  }))
)
const showModal = ref(false)
const sessions = ref([])
const openModal = () => {
  showModal.value = true
}
const handlingClick = (data) => {
  store.setProgramSelected(data)
  goToRoute('professional_patients_tracking', {
    id: data.id,
    patientId: params.id || 1,
  })
}

onMounted(async () => {
  if (params.id) {
    sessions.value = await store.loadPatientSessionStats(params.id || 0, { from: getMonday(getMonthAgoDate()) })
  }
})
</script>

<style lang="scss" scoped>
.FormTab4 {
  @include formGridConfig;

  .sessions {
    grid-column-start: 2;
    grid-column-end: 3;
  }

  .title {
    font-size: 1.2rem;
    margin: 0.5rem 0;
  }
}
</style>
