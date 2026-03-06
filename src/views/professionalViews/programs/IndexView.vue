<template>
  <div class="programsIndex">
    <SearchBar
      placeholder="Nombre, descripción, categoría…"
      persist-key="program_filters"
      @search="handlingSearch"
    />
    <div class="container">
      <CustomTable
        name="programList"
        title="Mis programas"
        :cells="cellsConfig"
        :page-size="5"
        :force-reload-data="true"
        :data="store.programsData.programs"
        :total-items="store.programsData.totalItems"
        @current-page="(val) => setCurrentPage('mine', val)"
        @click="handlingClick"
        @sort="(val) => handlingSort('mine', val)"
      />
      <CustomTable
        name="publicProgramList"
        title="Todos los programas públicos"
        :cells="cellsConfigPublic"
        :page-size="5"
        :force-reload-data="true"
        :data="store.publicProgramsData.programs"
        :total-items="store.publicProgramsData.totalItems"
        @current-page="(val) => setCurrentPage('public', val)"
        @click="handlingClick"
        @sort="(val) => handlingSort('public', val)"
      />
      <div class="buttonContainer">
        <SimpleButton @click="handlingNewProgram">Crear un nuevo programa</SimpleButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SearchBar from '@/components/professionals/SearchBar.vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
import { ref, computed, onMounted } from 'vue'
import tableConfig from '@/json/programsTable.json'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { copyJsonFile, goToRoute, SORT_ASC, SORT_DESC } from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
const { loadProgramsData, loadPublicProgramsData, setProgramSelected } = useProfessionalStore()
const store = useProfessionalStore()

const cellsConfig = ref(copyJsonFile(tableConfig))
const cellsConfigPublic = ref(copyJsonFile(tableConfig))
const searchText = ref('')
const sortOption = ref({ mine: [], public: [] })
const currentPage = ref({ mine: 1, public: 1 })

const params = computed(() => ({
  mine: {
    page: currentPage.value.mine,
    filter: searchText.value,
    orderBy: sortOption.value.mine[0] || 'name',
    orderType: sortOption.value.mine[1] || SORT_ASC,
  },
  public: {
    page: currentPage.value.public,
    filter: searchText.value,
    orderBy: sortOption.value.public[0] || 'name',
    orderType: sortOption.value.public[1] || SORT_ASC,
  },
}))

const handlingSearch = (data) => {
  searchText.value = data
  localStorage.setItem('program_filters', JSON.stringify({ searchText: searchText.value }))
  loadData()
}
const handlingNewProgram = () => {
  setProgramSelected({})
  goToRoute('professional_programs_form')
}
const handlingClick = (data) => {
  setProgramSelected({ ...data })
  goToRoute('professional_programs_form', { id: data.id })
}
const handlingSort = (key, cellIndex) => {
  sortOption.value[key] = [
    cellsConfig.value[cellIndex].key,
    cellsConfig.value[cellIndex].sortAsc ? SORT_ASC : SORT_DESC,
  ]
  if (key === 'mine') loadProgramsData(params.value.mine)
  else loadPublicProgramsData(params.value.public)
}
const setCurrentPage = (key, value) => {
  currentPage.value[key] = value
  if (key === 'mine') loadProgramsData(params.value.mine)
  else loadPublicProgramsData(params.value.public)
}

const loadData = () => {
  loadProgramsData(params.value.mine)
  loadPublicProgramsData(params.value.public)
}

onMounted(() => {
  const filters = JSON.parse(localStorage.getItem('program_filters') || '{"searchText":""}')
  searchText.value = filters.searchText
  loadData()
})
</script>

<style lang="scss" scoped>
.programsIndex {
  @include professionalPageStructure;
}
</style>
