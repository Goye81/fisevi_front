<template>
  <div class="LevelFormItem">
    <h2>
      {{ props.label }}

      <span
        v-show="!innerValue.exercises?.length"
        class="help-message warning"
      >
        Falta asignar un ejercicio
      </span>
    </h2>
    <BaseInputFile
      v-model="innerValue.file"
      warning="Es recomendable indicar el material necesario para ayudar a los/as pacientes"
      :name="'levelExplanation_' + name"
      label="Explicación del reto (PDF):"
      accept="application/pdf"
      :always-remove="true"
      :file-preview="fileData"
      :disabled="readOnly"
      @preview="(data) => emit('preview', data)"
    />
    <div class="exercisesDraggableContainer">
      <VueDraggableNext
        v-model="draggableModel"
        class="exercisesContainer"
        :class="{ enabled: !readOnly }"
        :draggable="readOnly ? '.nd' : '.draggable'"
        @change="sortTargets"
      >
        <ExerciseCard
          v-for="(item, index) in innerValue.exercises"
          :key="'levelData_' + index"
          :item="item"
          class="draggable"
          :allow-remove="!readOnly"
          @remove="removeExercise(index)"
        />
        <div
          v-if="!readOnly"
          class="exerciseCard addExercise"
          @click="appendExercise"
        ></div>
      </VueDraggableNext>
    </div>
    <div class="input-with-tooltip">
      <BaseInput
        :key="'binput_duration' + innerValue.weeks"
        :error="getError('weeks')"
        :value="innerValue.weeks + ''"
        label="Duración mínima del nivel (en semanas):"
        name="duration"
        :disabled="readOnly"
        type="number"
        min="0"
        max="54"
        @input="setWeeks($event.target.value)"
      />
      <Tooltip
        message="Aunque un/a paciente se ejercite todos los días, no pasa al siguiente nivel hasta que transcurre el número mínimo de semanas indicado en este campo."
      />
    </div>
    <div class="input-with-tooltip">
      <BaseInput
        :key="'binput_challenges' + innerValue.minChallenges + '_weeks_' + innerValue.weeks"
        :error="getError('minChallenges')"
        :value="innerValue.minChallenges + ''"
        label="Número mínimo de veces que el/la paciente debe realizar el reto para superar el nivel:"
        name="challenges"
        type="number"
        min="0"
        max="36"
        :disabled="readOnly"
        @input="setMinChallenges($event.target.value)"
      />
      <Tooltip
        message="Para superar un nivel el/la paciente debe ejercitarse el número mínimo de veces indicado en este campo, mientras no lo haga permanecerá en este nivel. El valor 0 veces significa que el/la paciente supera este nivel automáticamente si no se ejercita, basta con que transcurra el tiempo."
      />
    </div>
    <SimpleButton
      v-if="allowRemove && !readOnly"
      type="danger"
      @click="removeLevel"
    >
      Eliminar este nivel
    </SimpleButton>
  </div>
</template>

<script setup lang="ts">
import BaseInputFile from '@/components/base/BaseInputFile.vue'
import Tooltip from '@/components/common/Tooltip.vue'
import { computed, watch, ref } from 'vue'
import BaseInput from '@/components/base/BaseInput.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import ExerciseCard from '@/components/professionals/ExerciseCard.vue'
import { VueDraggableNext } from 'vue-draggable-next'
import { isInteger } from '@/composables/utils'
const emit = defineEmits([
  'update_level',
  'remove_level',
  'level_selected',
  'remove_exercise',
  'sort_exercises',
  'save_file',
  'remove_file',
  'preview',
])
const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
  accept: {
    type: String,
    default: 'application/pdf,image/*,video/*',
  },
  allowRemove: {
    type: Boolean,
    default: true,
  },
  value: {
    type: Object,
    default: () => ({}),
  },
  readOnly: { type: Boolean, default: false },
})

let timer: ReturnType<typeof setTimeout> | null = null

const errorsData = ref({
  weeks: '',
  minChallenges: '',
})

const getError = (key) => {
  if (errorsData.value[key]?.length) return errorsData.value[key] || ''
}

const innerValue = computed({
  get() {
    return props.value
  },
  set(value) {
    emit('update_level', value)
  },
})
const draggableModel = computed({
  get() {
    return innerValue.value.exercises
  },
  set(value) {
    innerValue.value.exercises = value
  },
})
const recomendationFileName = computed(() => (innerValue.value.file || { name: '' }).name)

const weeks = computed(() => innerValue.value.weeks)
const minChallenges = computed(() => innerValue.value.minChallenges)
const fileData = computed(() =>
  innerValue.value.fileId
    ? {
        url: innerValue.value.filePreview,
        name: innerValue.value.fileName || 'Explicación',
      }
    : {}
)

const removeLevel = () => emit('remove_level')

const appendExercise = () => emit('level_selected')
const removeExercise = (index) => emit('remove_exercise', index)
const sortTargets = () =>
  emit(
    'sort_exercises',
    (innerValue.value.exercises || []).map((exercise, index) => ({
      id: exercise.id,
      order: index + 1,
    }))
  )

const removeFile = () => {
  emit('remove_file')
  innerValue.value.fileId = 0
}

const setWeeks = (value) => {
  clearTimeout(timer as ReturnType<typeof setTimeout>)
  if (!isInteger(value)) {
    errorsData.value.weeks = 'El valor debe de ser un numero entero'
    return
  }
  if (value < 0 || value > 54) {
    errorsData.value.weeks = 'El valor debe estar entre 0 y 54'
    return
  }
  errorsData.value.weeks = ''
  timer = setTimeout(() => {
    innerValue.value.weeks = value
  }, 1000)
}

const setMinChallenges = (value) => {
  clearTimeout(timer as ReturnType<typeof setTimeout>)
  if (!isInteger(value)) {
    errorsData.value.minChallenges = 'El valor debe de ser un numero entero'
    return
  }
  if (value < 0 || value > 36) {
    errorsData.value.minChallenges = 'El valor debe estar entre 0 y 36'
    return
  }
  errorsData.value.minChallenges = ''
  timer = setTimeout(() => {
    innerValue.value.minChallenges = value
  }, 1000)
}

watch(recomendationFileName, (value) => {
  if (value.length) emit('save_file', innerValue.value.file)
  else removeFile()
})

watch(weeks, () => {
  const { id, weeks, minChallenges } = innerValue.value
  emit('update_level', { id, weeks, minChallenges })
})

watch(minChallenges, () => {
  const { id, weeks, minChallenges } = innerValue.value
  emit('update_level', { id, weeks, minChallenges })
})
</script>

<style lang="scss" scoped>
.LevelFormItem {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1rem 0 2rem 2rem;
  @include borderTop;

  h2 {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 0 0 -1rem -2rem;
  }

  .BaseInputFile,
  .SimpleSelect {
    max-width: 500px;
  }

  .SimpleButton {
    align-self: flex-start;
  }

  .exercisesContainer {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1rem;

    &.enabled {
      .draggable {
        cursor: move;
      }
    }

    .addExercise {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 10rem;
      color: $color-neutral-lightest;
      font-size: 4rem;
      background-color: $color-primary;
      background-image: url('@/assets/images/icons/plus.svg');
      background-repeat: no-repeat;
      background-position: center;
      border-radius: 5px;
      cursor: pointer;
    }
  }

  .help-message {
    @include helpMessage;
    margin-top: 0;
  }

  .input-with-tooltip {
    width: clamp(280px, 100%, 500px);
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
}
</style>
