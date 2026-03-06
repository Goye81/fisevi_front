<template>
  <div class="hospitalIndex">
    <SearchBar
      placeholder="Nombre, provincia..."
      persist-key="hospital_filters"
      @search="handlingSearch"
    />
    <div class="container">
      <CustomTable
        name="hospital"
        :cells="cellsConfig"
        :data="cellsFilteredData"
        @click="handlingClick"
      />
      <div class="buttonContainer">
        <SimpleButton @click="handlingNewHospital">Registrar un nuevo hospital</SimpleButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SearchBar from '@/components/professionals/SearchBar.vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
import { computed, ref, onMounted } from 'vue'
import tableConfig from '@/json/hospitalTable.json'
import { goToRoute, isWordInText } from '@/composables/utils'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
const store = useProfessionalStore()

const cellsConfig = ref(tableConfig)
const cellsData = ref([])

const searchText = ref('')
const cellsFilteredData = computed(() =>
  cellsData.value.filter(
    (data) => isWordInText(searchText.value, data?.name ?? '') || isWordInText(searchText.value, data?.province ?? '')
  )
)
const handlingSearch = (data) => {
  searchText.value = data
  localStorage.setItem('hospital_filters', JSON.stringify({ searchText: searchText.value }))
}
const handlingClick = (data) => {
  store.setHospitalSelected({ ...data })
  goToRoute('professional_hospital_form', { id: data.id })
}
const handlingNewHospital = () => {
  store.setHospitalSelected({})
  goToRoute('professional_hospital_form')
}
onMounted(async () => {
  const filters = JSON.parse(localStorage.getItem('hospital_filters') || '{"searchText":""}')
  searchText.value = filters.searchText
  await store.loadHospitalsData()
  cellsData.value = store.hospitalsData
})
</script>

<style lang="scss" scoped>
.hospitalIndex {
  @include professionalPageStructure;
}
</style>
