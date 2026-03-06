<template>
  <div class="professionalsIndex">
    <SearchBar
      placeholder="Nombre, apellidos, email, hospital..."
      persist-key="professional_filters"
      @search="handlingSearch"
    />
    <div class="container">
      <CustomTable
        name="professionalList"
        :cells="cellsConfig"
        :data="cellsFilteredData"
        @click="handlingClick"
      />
      <div class="buttonContainer">
        <SimpleButton @click="handlingNewProfessional">Registrar un nuevo profesional</SimpleButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SearchBar from '@/components/professionals/SearchBar.vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
import { onMounted, computed, ref } from 'vue'
import tableConfig from '@/json/professionalsTable.json'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { goToRoute, isWordInText } from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
const store = useProfessionalStore()

const cellsConfig = ref(tableConfig)
const cellsData = ref([])

const searchText = ref('')
const cellsFilteredData = computed(() =>
  cellsData.value.filter(
    (data) =>
      isWordInText(searchText.value, data?.firstName ?? '') ||
      isWordInText(searchText.value, data?.lastName ?? '') ||
      isWordInText(searchText.value, data?.email ?? '') ||
      isWordInText(searchText.value, data?.hospital ?? '')
  )
)
const handlingSearch = (data) => {
  searchText.value = data
  localStorage.setItem('professional_filters', JSON.stringify({ searchText: searchText.value }))
}
const handlingClick = (data) => {
  store.setProfessionalsSelected({ ...data })
  goToRoute('professional_list_form', { id: data.id })
}
const handlingNewProfessional = () => {
  store.setProfessionalsSelected({})
  goToRoute('professional_list_form')
}

onMounted(async () => {
  const filters = JSON.parse(localStorage.getItem('professional_filters') || '{"searchText":""}')
  searchText.value = filters.searchText
  await store.loadProfessionalsData()
  cellsData.value = store.professionalData
})
</script>

<style lang="scss" scoped>
.professionalsIndex {
  @include professionalPageStructure;
}
</style>
