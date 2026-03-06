<template>
  <div class="FormTab3">
    <PatientResume />
    <div class="section">
      <p class="title">Evolución somatométrica</p>
      <div
        v-if="evaluationData.length"
        class="evolutionsData"
      >
        <EvolutionResume :item="itemSelected" />
        <TablePagination
          :items="evaluationData"
          :page-size="1"
          :prop-current-page="evaluationData.length"
          @items-page="setCurrentItem"
        />
      </div>
      <div v-else>
        <span class="notFound">No hay datos disponibles</span>
      </div>
      <div class="somatometriesOptions">
        <SimpleButton
          v-if="!readOnly"
          @click="openModal"
          >Añadir somatometría
        </SimpleButton>
        <ExcelGenerator
          v-if="evaluationData.length"
          :options="excelOptions"
          >Exportar somatometrías</ExcelGenerator
        >
      </div>
    </div>
    <SomatometryModal v-model="showModal" />
  </div>
</template>

<script setup lang="ts">
import PatientResume from '@/components/professionals/PatientResume.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import EvolutionResume from '@/components/professionals/EvolutionResume.vue'
import TablePagination from '@/components/professionals/TablePagination.vue'
import { computed, ref, watch } from 'vue'
import SomatometryModal from '@/components/modals/professionals/SomatometryModal.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import ExcelGenerator from '@/components/common/ExcelGenerator.vue'
import { dateFormat, getGenderText, getHospitalNameById, getFileName, cleanString } from '@/composables/utils'
const store = useProfessionalStore()

defineProps({
  readOnly: { type: Boolean, default: false },
})

const personalData = computed(() => store.patientData.personalData)

const evaluationData = computed({
  get() {
    return store.patientData.somatometries
  },
  set(value) {
    store.setPatientData('somatometries', value)
  },
})

const fullName = computed(() =>
  cleanString(`${personalData.value.firstName || ''} ${personalData.value.lastName || ''}`)
)

const excelOptions = computed(() => ({
  tables: [
    {
      name: 'DATOS PACIENTE',
      key: 'personalData',
      cells: [
        { name: '', key: 'title' },
        { name: '', key: 'value' },
      ],
    },
    {
      name: 'SOMATOMETRÍAS',
      key: 'somatometries',
      cells: [
        { name: 'Fecha de medición', key: 'date' },
        { name: 'Edad (años)', key: 'age' },
        { name: 'Tanner', key: 'tanner' },
        { name: 'Estatura (cm)', key: 'height' },
        { name: 'Peso (kg)', key: 'weight' },
        { name: 'IMC (kg/m2)', key: 'bmi' },
        { name: 'Grasa corporal (%)', key: 'body_fat' },
        { name: 'Consumo de O2 pico (mL/kg/min)', key: 'vo2Max' },
      ],
    },
  ],
  sourceData: {
    personalData: [
      { title: 'Nombre', value: personalData.value.firstName },
      { title: 'Apellidos', value: personalData.value.lastName },
      { title: 'Email', value: personalData.value.email },
      { title: 'ID', value: personalData.value.userId },
      { title: 'Sexo', value: getGenderText(personalData.value.sex) },
      { title: 'Fecha de nacimiento', value: dateFormat(personalData.value.birthDate) },
      { title: 'Hospital', value: getHospitalNameById(store.hospitalsData, personalData.value.hospitalId) },
    ],
    somatometries: evaluationData.value,
  },
  sheetName: 'Somatometrías',
  fileName: getFileName(`Somatometrías de ${fullName.value}`),
}))

const itemSelected = ref({})

const setCurrentItem = (item) => {
  itemSelected.value = item[0]
}

const showModal = ref(false)
const openModal = () => {
  showModal.value = true
}

watch(evaluationData, () => {
  itemSelected.value = evaluationData.value[Math.max(evaluationData.value.length - 1, 0)] || {}
})
</script>

<style lang="scss" scoped>
.FormTab3 {
  @include formGridConfig;
  .evolutionsData {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: fit-content;
    margin: 2rem 0 1rem;
  }
  .title {
    font-size: 1.2rem;
    margin: 0.5rem 0;
  }
  .notFound {
    color: $color-neutral-mid-darker;
    margin: 1rem 0;
    display: block;
  }
  .somatometriesOptions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }
}
</style>
