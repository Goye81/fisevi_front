<template>
  <div class="FormTab2">
    <div
      v-show="false"
      class="levelAlert"
    >
      <p class="levelAlertContent">
        <img
          class="info"
          src="@/assets/images/icons/info.svg"
          alt="info"
        />
        <span>No se pueden modificar los niveles porque el programa fue asignado a pacientes.</span>
      </p>
    </div>
    <div
      v-show="!innerValue.length"
      class="levelAlert"
    >
      <p class="levelAlertContent">
        <img
          class="info"
          src="@/assets/images/icons/info.svg"
          alt="info"
        />
        <span>El programa debe tener al menos un nivel.</span>
      </p>
    </div>
    <div class="levelsContainer">
      <LevelFormItem
        v-for="(level, index) in innerValue"
        :key="'Level_item_' + index"
        :value="level"
        :name="'item_' + index"
        :label="'Nivel ' + (index + 1)"
        :read-only="readOnly"
        @update_level="(val) => setLevelChange(index, val)"
        @remove_level="removeLevel(index)"
        @level_selected="setLevelIndex(index)"
        @sort_exercises="(exerciseList) => sortExercises(index, exerciseList)"
        @remove_exercise="(exerciseIndex) => removeExercise(index, exerciseIndex)"
        @save_file="(file) => saveFile(index, file)"
        @remove_file="removeFile(index)"
        @preview="showPreviewModal"
      />
    </div>
    <div class="newLevelContainer">
      <div
        v-if="!readOnly"
        class="buttonContainer"
      >
        <SimpleButton @click="addLevel">Añadir un nivel</SimpleButton>
      </div>
      <div class="input-with-tooltip">
        <BaseSelect
          :key="'bselect' + prodigyOptions.length + '_hid_' + prodigityLevel"
          v-model="prodigityLevel"
          :value="prodigityLevel"
          label="Un nivel tiene ejercicios más duros o difíciles de hacer que los otros:"
          :options="prodigyOptions"
          name="medalProdigyLevel"
        />
        <Tooltip
          message="Este campo está relacionado con la medalla Portento Físico que los/las pacientes pueden ganar
         mientras hacen los retos del programa. Si uno de los niveles del programa es más difícil o duro que el resto,
          indícalo aquí para que cuando los/las pacientes lo hagan reciban una medalla y ayudarles así a seguir
           motivados para seguir ejercitándose."
        />
      </div>
      <p><icon icon="fa-clock"></icon> Duración total del programa: {{ weeks }} semanas</p>
    </div>
    <ProgramExercisesModal
      v-model="showModal"
      @selected="appendExercise"
    />
    <Modal
      v-show="previewModal"
      size="xl"
      :modal-header="true"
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
import { computed, ref, watch } from 'vue'
import LevelFormItem from '@/views/professionalViews/programs/form/LevelFormItem.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import ProgramExercisesModal from '@/components/modals/professionals/ProgramExercisesModal.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import { getRouteParams } from '@/composables/utils'
import { useToast } from 'vue-toastification'
import Modal from '@/components/common/Modal.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import Tooltip from '@/components/common/Tooltip.vue'

const toast = useToast()

const {
  addLevelToProgram,
  updateLevel,
  deleteLevel,
  assignExerciseToLevel,
  removeExerciseToLevel,
  sortLevelData,
  updateExerciseFile,
  removeExerciseFile,
  updateProdigyLevel,
} = useProfessionalStore()

const emit = defineEmits(['update:programData'])
const props = defineProps({
  programData: { type: Array, default: () => [] },
  readOnly: { type: Boolean, default: false },
  medalProdigyLevel: { type: Number, default: 0 },
})
const params = getRouteParams()
const currentLevelIndex = ref(0)
const firstLoad = ref(true)
const innerValue = computed({
  get() {
    return props.programData || []
  },
  set(value) {
    emit('update:programData', value)
  },
})
const prodigityLevel = ref(`${props.medalProdigyLevel}`)
const propsProdigityLevel = computed(() => props.medalProdigyLevel)
watch(propsProdigityLevel, () => {
  prodigityLevel.value = `${props.medalProdigyLevel || 0}`
})
watch(prodigityLevel, async () => {
  if (firstLoad.value) {
    firstLoad.value = false
  } else {
    const response = await updateProdigyLevel(params.id, prodigityLevel.value)
    if (response.success) toast.success('El nivel más difícil se ha actualizado con éxito')
  }
})
const prodigyOptions = computed(() => [
  { key: '0', value: 'No' },
  ...innerValue.value.map((level, index) => ({ key: `${level.id}`, value: `Nivel ${index + 1}` })),
])
const weeks = computed(() => innerValue.value.reduce((acc, cur) => acc + +cur.weeks, 0))
const showModal = ref(false)
const previewModal = ref(false)
const iframeSrc = ref('')
const setLevelChange = async (index, value) => {
  const { id, weeks, minChallenges } = value
  const data = await updateLevel(id, { weeks, minChallenges })
  if (data.level) {
    innerValue.value[index].weeks = weeks
    innerValue.value[index].minChallenges = minChallenges
    toast.success('El nivel se ha actualizado con éxito')
  }
}
const setLevelIndex = (index) => {
  currentLevelIndex.value = index
  showModal.value = true
}
const addLevel = async () => {
  const data = await addLevelToProgram({
    programId: params.id,
    weeks: 1,
    minChallenges: 0,
  })
  if (data.level?.id) {
    innerValue.value.push({ ...data.level })
  }
  toast.success('El nivel se ha guardado con éxito')
}
const removeLevel = async (index) => {
  if (await deleteLevel(innerValue.value[index].id)) {
    validateHardestLevel(index)
    innerValue.value.splice(index, 1)
    toast.success('El nivel se ha eliminado')
  }
}
const validateHardestLevel = (indexRemoved) => {
  const hardLevelIndex = innerValue.value.findIndex((level) => `${level.id}` === `${prodigityLevel.value}`)
  if (hardLevelIndex >= indexRemoved) prodigityLevel.value = '0'
}
const appendExercise = async (exerciseObj) => {
  const index = currentLevelIndex.value
  const exercises = innerValue.value[currentLevelIndex.value].exercises || []
  const { levelExercise } = await assignExerciseToLevel(innerValue.value[currentLevelIndex.value].id, exerciseObj.id)
  if (levelExercise?.id) {
    innerValue.value[index].exercises = [
      ...(exercises || []),
      {
        ...levelExercise,
        name: exerciseObj.name,
        thumbnail: exerciseObj.thumbnail,
      },
    ]
  }
  toast.success('Se ha agregado el ejercicio')
}
const removeExercise = async (levelIndex, exerciseIndex) => {
  if (await removeExerciseToLevel(innerValue.value[levelIndex].exercises[exerciseIndex].id)) {
    innerValue.value[levelIndex].exercises.splice(exerciseIndex, 1)
    toast.success('El ejercicio se ha eliminado')
  }
}
const sortExercises = async (index, list) => {
  await sortLevelData(innerValue.value[index].id, { exercises: list })
  toast.success('El nivel se ha actualizado con éxito')
}
const removeFile = async (index) => {
  await removeExerciseFile(innerValue.value[index].id)
  toast.success('El archivo se ha eliminado')
}
const saveFile = async (index, file) => {
  await updateExerciseFile(innerValue.value[index].id, file)
  toast.success('El archivo se ha guardado con éxito')
}
const showPreviewModal = (data) => {
  previewModal.value = true
  iframeSrc.value = data
}
const closeModal = () => {
  previewModal.value = false
}
</script>

<style lang="scss" scoped>
.FormTab2 {
  .levelAlert {
    display: grid;
    place-items: center;
    padding: 2rem 1rem;

    .levelAlertContent {
      background-color: $color-danger-light;
      padding: 1rem;
      border-radius: 0.5rem;
      color: $color-danger;
      display: grid;
      grid-template-columns: 2rem auto;
      gap: 1rem;
      align-items: center;
      max-width: 500px;

      .info {
        height: 2rem;
        filter: hue-rotate(180deg) brightness(90%);
      }
    }
  }
  .levelsContainer {
    .LevelFormItem:first-child {
      border: none;
    }
  }
  .newLevelContainer {
    @include borderTop;
    padding-top: 1rem;

    .buttonContainer {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }
  }

  .input-with-tooltip {
    margin-top: 1.5rem;
    width: clamp(280px, 100%, 600px);
    display: flex;
    flex-direction: row;
    gap: 1rem;
    align-items: center;

    .Tooltip {
      align-self: flex-end;
      margin-bottom: 0.9rem;
    }

    .BaseInput {
      width: 85%;
    }
  }
  @include modalPreview;
}
</style>
