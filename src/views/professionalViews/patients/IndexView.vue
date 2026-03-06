<template>
  <div class="patientIndex">
    <SearchBarPatients
      :program-value="programSelected.name"
      persist-key="patient_filters"
      @search="handlingSearch"
      @program="showModal = true"
      @remove-program="clearProgram"
    />
    <div class="container">
      <CustomTable
        name="patients"
        :page-size="10"
        :cells="cellsConfig"
        :force-reload-data="true"
        :data="store.patientsData.patients"
        :total-items="store.patientsData.totalCount"
        @click="handlingClick"
        @current-page="setCurrentPage"
        @sort="handlingSort"
      />
      <div class="buttonContainer">
        <SimpleButton @click="goToRoute('professional_patients_form')">Registrar un nuevo paciente</SimpleButton>
      </div>
    </div>
    <PatientProgramFilterModal
      v-model="showModal"
      @program-selected="setProgramSelected"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import SearchBarPatients from '@/components/professionals/SearchBarPatients.vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
import tableConfig from '@/json/patientsTable.json'
import { goToRoute, SORT_ASC, SORT_DESC } from '@/composables/utils'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import PatientProgramFilterModal from '@//components/modals/professionals/PatientProgramFilterModal.vue'
const store = useProfessionalStore()
const { loadPatientsData } = useProfessionalStore()

const cellsConfig = ref(tableConfig)
const currentPage = ref(1)
const searchText = ref('')
const showModal = ref(false)
const programSelected = ref({
  id: 0,
  name: '',
})
const sortOption = ref(['name', SORT_ASC])

const params = computed(() => ({
  page: currentPage.value,
  filter: searchText.value,
  orderBy: sortOption.value[0],
  orderType: sortOption.value[1],
  programId: programSelected.value.id,
}))

const handlingSearch = (data) => {
  searchText.value = data
  persistFilters()
  if (data.length) loadPatientsData(params.value)
}

const setCurrentPage = (data) => {
  currentPage.value = data.value
  loadPatientsData(params.value)
}

const handlingClick = (data) => goToRoute('professional_patients_form', { id: data.id })
const handlingSort = (cellIndex) => {
  sortOption.value = [cellsConfig.value[cellIndex].key, cellsConfig.value[cellIndex].sortAsc ? SORT_ASC : SORT_DESC]
  loadPatientsData(params.value)
}

const clearProgram = () => {
  programSelected.value = {
    id: 0,
    name: '',
  }
  persistFilters()
  loadPatientsData(params.value)
}

const setProgramSelected = (program) => {
  programSelected.value = program
  persistFilters()
  loadPatientsData(params.value)
}

const persistFilters = () => {
  localStorage.setItem(
    'patient_filters',
    JSON.stringify({
      programSelected: programSelected.value,
      searchText: searchText.value,
    })
  )
}

onMounted(() => {
  const filters = JSON.parse(
    localStorage.getItem('patient_filters') || '{"programSelected":{"id":0,"name":""},"searchText":""}'
  )
  programSelected.value = filters.programSelected
  searchText.value = filters.searchText

  loadPatientsData(params.value)
})
</script>

<style lang="scss" scoped>
.patientIndex {
  @include professionalPageStructure;
}
</style>
