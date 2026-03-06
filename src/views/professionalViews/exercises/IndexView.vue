<template>
  <div class="exercisesIndex">
    <SearchBar
      placeholder="Nombre..."
      persist-key="exercise_filters"
      @search="filterBy"
    />

    <div class="container">
      <h2>Mis ejercicios</h2>

      <ExercisesTable
        :exercises="mineExercises"
        :pages="mineExercisesTotalPages"
        :current-page="myExercisesParameters.page"
        @sort="changeMyExercisesParams({ orderBy: $event.sortBy, orderType: $event.sortType })"
        @open-exercise="openExercise"
        @change-page="changeMyExercisesParams({ page: $event })"
      />

      <h2>Todos los ejercicios públicos</h2>

      <ExercisesTable
        :exercises="publicExercises"
        :pages="publicExercisesTotalPages"
        :current-page="publicExercisesParameters.page"
        @sort="changePublicExercisesParams({ orderBy: $event.sortBy, orderType: $event.sortType })"
        @change-page="changePublicExercisesParams({ page: $event })"
        @open-exercise="openExercise"
      />

      <div class="buttonContainer">
        <SimpleButton @click="goToRoute('professional_exercises_form')"> Crear un nuevo ejercicio </SimpleButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SearchBar from '@/components/professionals/SearchBar.vue'
import ExercisesTable from '@/components/professionals/ExercisesTable.vue'
import { onMounted, computed, ref } from 'vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { goToRoute } from '@/composables/utils'
import { useExerciseStore } from '@/stores/professional/exercisesStore'

const exerciseStore = useExerciseStore()
const ITEMS_PER_PAGE = 5

const DEFAULT_PARAMETERS = Object.freeze({
  mine: true, // To get only mine exercises
  page: 1,
  limit: ITEMS_PER_PAGE, // items per page
  filter: null,
  orderBy: null,
  orderType: null,
})

const myExercisesParameters = ref({ ...DEFAULT_PARAMETERS })
const publicExercisesParameters = ref({ ...DEFAULT_PARAMETERS, mine: false })

const mineExercises = computed(() => getExercisesTableFields(exerciseStore.mineExercises))
const publicExercises = computed(() => getExercisesTableFields(exerciseStore.publicExercises))
const mineExercisesTotalPages = computed(() => exerciseStore.mineExercisesTotalItems)
const publicExercisesTotalPages = computed(() => exerciseStore.publicExercisesTotalItems)

onMounted(async () => {
  const filters = JSON.parse(localStorage.getItem('exercise_filters') || '{"searchText":""}')
  myExercisesParameters.value = { ...myExercisesParameters.value, filter: filters.searchText }
  publicExercisesParameters.value = { ...publicExercisesParameters.value, filter: filters.searchText }
  await fetchMyExercises()
  await fetchPublicExercises()
})

const getExercisesTableFields = (exercises: any[]) => {
  return exercises.map((exercise) => {
    const { id, name, programs, type, thumbnail } = exercise
    return {
      id,
      name,
      thumbnail,
      programs,
      type,
    }
  })
}

const filterBy = (text: string) => {
  localStorage.setItem('exercise_filters', JSON.stringify({ searchText: text }))
  changeMyExercisesParams({ filter: text })
  changePublicExercisesParams({ filter: text })
}

const changeMyExercisesParams = async (params: any) => {
  if (params.orderType === 'none') {
    params.orderType = null
    params.orderBy = null
  }

  myExercisesParameters.value = { ...myExercisesParameters.value, ...params }
  fetchMyExercises()
}

const changePublicExercisesParams = async (params: any) => {
  if (params.orderType === 'none') {
    params.orderType = null
    params.orderBy = null
  }

  publicExercisesParameters.value = { ...publicExercisesParameters.value, ...params }

  fetchPublicExercises()
}

const fetchMyExercises = async () => {
  await exerciseStore.loadMineExercises(myExercisesParameters.value)
}

const fetchPublicExercises = async () => {
  await exerciseStore.loadPublicExercises(publicExercisesParameters.value)
}

const openExercise = (exerciseId: number) => {
  goToRoute('professional_exercises_form', { id: exerciseId })
}
</script>

<style lang="scss" scoped>
.exercisesIndex {
  @include professionalPageStructure;
}
</style>
