<template>
  <div class="ProgramExercisesModal">
    <BaseModal
      v-model="innerValue"
      size="md"
      padding="2rem"
      title="Asignar ejercicio"
    >
      <div class="programsTable">
        <div class="tables">
          <div class="filterContainer">
            <label>
              <SearchBar
                placeholder="Nombre del ejercicio"
                @search="handlingSearch"
              />
            </label>
          </div>
          <CustomTable
            v-show="mineExercisesTotalPages"
            name="programList"
            title="Mis Ejercicios"
            :page-size="5"
            :force-reload-data="true"
            :cells="cellsConfig"
            :data="exercisesData.mine"
            :total-items="mineExercisesTotalPages"
            @current-page="(val) => setCurrentPage('mine', val)"
            @click="assignProgram"
            @sort="(val) => handlingSort('mine', val)"
          />
          <CustomTable
            v-show="publicExercisesTotalPages"
            name="programList"
            title="Ejercicios Públicos"
            :page-size="5"
            :force-reload-data="true"
            :cells="cellsConfigPublic"
            :data="exercisesData.public"
            :total-items="publicExercisesTotalPages"
            @current-page="(val) => setCurrentPage('public', val)"
            @click="assignProgram"
            @sort="(val) => handlingSort('public', val)"
          />
          <p
            v-show="!publicExercisesTotalPages && !mineExercisesTotalPages"
            class="notFound"
          >
            No hay datos disponibles
          </p>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import BaseModal from '@/components/base/BaseModal.vue'
import { computed, onMounted, ref } from 'vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
import { copyJsonFile, SORT_ASC, SORT_DESC } from '@/composables/utils'
import SearchBar from '@/components/professionals/SearchBar.vue'
import { useExerciseStore } from '@/stores/professional/exercisesStore'
const exerciseStore = useExerciseStore()
const emit = defineEmits(['update:modelValue', 'selected'])
const props = defineProps({
  modelValue: { type: Boolean, default: true },
})

const cellsConfig = ref([
  {
    header: 'Nombre',
    allowSort: true,
    currentSort: true,
    sortAsc: true,
    key: 'name',
  },
  {
    header: 'Acción',
    allowSort: false,
    currentSort: false,
    sortAsc: true,
    className: 'center',
    type: 'link',
    key: 'assign',
  },
])

const cellsConfigPublic = ref(copyJsonFile(cellsConfig.value))

const sortOption = ref({ mine: SORT_ASC, public: SORT_DESC })
const currentPage = ref({ mine: 1, public: 1 })
const filterProgram = ref('')
const programId = ref(0)
const programName = ref('')

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const mineExercises = computed(() => exerciseStore.mineExercises)
const publicExercises = computed(() => exerciseStore.publicExercises)
const mineExercisesTotalPages = computed(() => Math.ceil(exerciseStore.mineExercisesTotalItems))
const publicExercisesTotalPages = computed(() => Math.ceil(exerciseStore.publicExercisesTotalItems))

const exercisesData = computed(() => ({
  mine: (mineExercises.value || []).map((exercise) => ({
    ...exercise,
    assign: 'Asignar Ejercicio',
  })),
  public: (publicExercises.value || []).map((exercise) => ({
    ...exercise,
    assign: 'Asignar Ejercicio',
  })),
}))

const params = computed(() => ({
  mine: {
    mine: true,
    page: currentPage.value.mine,
    orderBy: 'name',
    orderType: sortOption.value.mine,
    filter: filterProgram.value,
    limit: 5,
  },
  public: {
    page: currentPage.value.public,
    orderBy: 'name',
    orderType: sortOption.value.public,
    filter: filterProgram.value,
    limit: 5,
  },
}))

const closeModal = () => (innerValue.value = false)
const assignProgram = (item) => {
  programId.value = item.id
  programName.value = item.name
  emit('selected', item)
  closeModal()
}
const handlingSearch = (search) => {
  filterProgram.value = search
  loadExercises()
}
const handlingSort = (key, cellIndex) => {
  sortOption.value[key] = cellsConfig.value[cellIndex].sortAsc ? SORT_ASC : SORT_DESC
  if (key === 'mine') exerciseStore.loadMineExercises(params.value.mine)
  else exerciseStore.loadPublicExercises(params.value.public)
}

const setCurrentPage = (key, value) => {
  currentPage.value[key] = value
  if (key === 'mine') exerciseStore.loadMineExercises(params.value.mine)
  else exerciseStore.loadPublicExercises(params.value.public)
}

const loadExercises = () => {
  exerciseStore.loadMineExercises(params.value.mine)
  exerciseStore.loadPublicExercises(params.value.public)
}
onMounted(() => {
  loadExercises()
})
</script>

<style lang="scss" scoped>
.ProgramExercisesModal {
  .programsTable,
  .formContent {
    display: flex;
    flex-direction: column;
  }
  .formContent {
    gap: 3rem;

    .face {
      background-image: url('@/assets/images/icons/error.svg');
      background-repeat: no-repeat;
      background-size: contain;
      background-position: center;
      width: 4rem;
      height: 4rem;
      margin: auto;
    }

    span {
      text-align: center;
      color: $color-neutral;
    }

    .SimpleButton {
      align-self: center;
    }
  }

  .programsTable {
    gap: 2rem;

    .notFound {
      margin: 0;
      text-align: center;
    }

    .dateContainer {
      display: flex;
      flex-direction: column;
      gap: 1rem;

      .buttonContainer {
        display: flex;
        gap: 2rem;
        margin: auto;
      }
    }

    .filterContainer {
      display: flex;
      justify-content: space-between;
      margin-bottom: 2rem;

      label {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        color: $color-neutral-dark;
      }

      :deep(.SearchBar) {
        input {
          border: 1px solid $color-neutral;
        }
      }
    }

    :deep(.BaseInput) {
      label {
        color: $color-neutral-dark;
        font-weight: bold;
      }
    }

    :deep(.CustomTable) {
      h2 {
        font-size: 1rem;
      }
      table {
        margin: 0 0 2rem;
      }
    }
  }
}
</style>
