<template>
  <div class="PatientProgramFilterModal">
    <BaseModal
      v-model="innerValue"
      size="lg"
      padding="2rem"
      title="Seleccionar"
    >
      <div class="programsTable">
        <div class="filterContainer">
          <SearchBar
            placeholder="Nombre, descripción, categoría..."
            @search="handlingSearch"
          />
        </div>
        <CustomTable
          v-show="store.programsData.totalItems"
          name="programList"
          title="Mis Programas"
          :page-size="5"
          :force-reload-data="true"
          :cells="cellsConfig"
          :data="programData.mine"
          :total-items="store.programsData.totalItems"
          @current-page="(val) => setCurrentPage('mine', val)"
          @click="assignProgram"
          @sort="(val) => handlingSort('mine', val)"
        />
        <CustomTable
          v-show="store.publicProgramsData.totalItems"
          name="programList"
          title="Programas Públicos"
          :page-size="5"
          :force-reload-data="true"
          :cells="cellsConfigPublic"
          :data="programData.public"
          :total-items="store.publicProgramsData.totalItems"
          @current-page="(val) => setCurrentPage('public', val)"
          @click="assignProgram"
          @sort="(val) => handlingSort('public', val)"
        />
        <p
          v-show="!store.programsData.totalItems && !store.publicProgramsData.totalItems"
          class="notFound"
        >
          No hay datos disponibles
        </p>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import BaseModal from '@/components/base/BaseModal.vue'
import { computed, ref, watch } from 'vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import { copyJsonFile, SORT_ASC, SORT_DESC } from '@/composables/utils'
import SearchBar from '@/components/professionals/SearchBar.vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
const store = useProfessionalStore()
const emit = defineEmits(['update:modelValue', 'program-selected'])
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
    type: 'link',
  },
])

const cellsConfigPublic = ref(copyJsonFile(cellsConfig.value))

const sortOption = ref({ mine: SORT_ASC, public: SORT_DESC })
const currentPage = ref({ mine: 1, public: 1 })
const filterProgram = ref('')

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const hasIncompleteProgram = computed(() => store.patientData.programs.some((program) => !program.finishAt))

const programData = computed(() => ({
  mine: (store.programsData.programs || []).map((program) => ({
    id: program.id,
    name: program.name,
  })),
  public: (store.publicProgramsData.programs || []).map((program) => ({
    id: program.id,
    name: program.name,
  })),
}))

const params = computed(() => ({
  mine: {
    page: currentPage.value.mine,
    orderBy: 'name',
    orderType: sortOption.value.mine,
    filter: filterProgram.value,
    isReady: true,
  },
  public: {
    page: currentPage.value.public,
    orderBy: 'name',
    orderType: sortOption.value.public,
    filter: filterProgram.value,
    isReady: true,
  },
}))

const closeModal = () => (innerValue.value = false)
const assignProgram = (item) => {
  emit('program-selected', {
    id: item.id,
    name: item.name,
  })
  closeModal()
}
const handlingSearch = (search) => {
  filterProgram.value = search
  loadPrograms()
}
const handlingSort = (key, cellIndex) => {
  sortOption.value[key] = cellsConfig.value[cellIndex].sortAsc ? SORT_ASC : SORT_DESC
  if (key === 'mine') store.loadProgramsData(params.value.mine)
  else store.loadPublicProgramsData(params.value.public)
}

const setCurrentPage = (key, value) => {
  currentPage.value[key] = value
  if (key === 'mine') store.loadProgramsData(params.value.mine)
  else store.loadPublicProgramsData(params.value.public)
}

const loadPrograms = () => {
  store.loadProgramsData(params.value.mine)
  store.loadPublicProgramsData(params.value.public)
}
watch(innerValue, () => {
  if (innerValue.value && !hasIncompleteProgram.value) loadPrograms()
})
</script>

<style lang="scss" scoped>
.PatientProgramFilterModal {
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

      label {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        color: $color-neutral-dark;
      }

      :deep(.SearchBar) {
        width: 100%;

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

    .ReturnText {
      margin: 0 0 1rem;
    }

    .dateInput {
      @include dateInput;
    }
  }
}
</style>
