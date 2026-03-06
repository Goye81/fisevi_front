<template>
  <div
    v-if="exercise"
    class="exercisesForm"
  >
    <ReturnText @click="goToRoute('professional_exercises')" />
    <div class="commonForm">
      <div>
        <div>
          <BaseInput
            v-model="exercise.name"
            label="Nombre:"
            name="name"
            required
            maxlength="50"
            :disabled="readOnly"
          />
          <p
            v-if="errors.name"
            class="help-message"
          >
            {{ errors.name }}
          </p>
        </div>

        <div class="switcher-content">
          <SimpleSwitch
            v-model="isPublic"
            label="Visibilidad:"
            :options="['Privado', 'Público']"
            :disabled="readOnly"
          />

          <Tooltip
            message="Los ejercicios públicos son visibles por otros profesionales y pueden utilizarlos en sus programas o copiarlos y adaptarlos a sus necesidades"
          />
        </div>
        <div class="switcher-content">
          <SimpleSwitch
            v-model="isActive"
            label="Estado:"
            :options="['Activo', 'Desactivado']"
            :disabled="readOnly"
          />

          <Tooltip message="Los ejercicios desactivados no pueden añadirse a nuevos programas" />
        </div>

        <div class="switcher-content">
          <SimpleSwitch
            v-model="isYouTubeType"
            label="Tipo de contenido:"
            :options="['YouTube', 'PDF']"
            :disabled="readOnly"
          />
        </div>

        <div class="switcher-content points">
          <div>
            <BaseInput
              v-model="exercise.points"
              label="Puntos:"
              name="points"
              type="number"
              min="1"
              max="100"
              required
              :disabled="readOnly"
            />
            <p
              v-if="errors.points"
              class="help-message"
            >
              {{ errors.points }}
            </p>
          </div>
          <Tooltip
            message="Cuanto más exigente y largo es un ejercicio más puntos debe darle a el/la paciente cada vez
           que lo hace. Los ejercicios por defecto tienen tres puntos, aunque los muy fáciles pueden tener sólo uno.
           Los ejercicios que en realidad son una serie de ejercicios pueden tener hasta un máximo de 100 puntos."
          />
        </div>
      </div>

      <div>
        <BaseInputThumbnail
          v-show="showThumbnail"
          label="Miniatura:"
          name="exerciseThumbnail"
          accept="image/*"
          image-class="exercise_default"
          :image="thumbnail"
          :disabled="readOnly"
          @update:model-value="setFileSelected"
        />
        <p
          v-if="errors.thumbnail"
          class="help-message"
        >
          {{ errors.thumbnail }}
        </p>
      </div>

      <Modal
        v-show="openModal"
        size="sm"
        :modal-header="false"
        @close="closeModal"
      >
        <h4>¿Estás seguro de que quieres cambiar el tipo de contenido?</h4>
        <p>{{ question }}</p>
        <div class="buttonContainer">
          <SimpleButton
            type="danger"
            @click="closeModal(true)"
            >Borrar y cambiar</SimpleButton
          >
          <SimpleButton @click="closeModal">Cancelar</SimpleButton>
        </div>
      </Modal>
    </div>

    <div class="tabs-content">
      <!-- <FormTab1 v-model="exerciseData.videoFile" v-show="exerciseData.type === 'vid'"/> -->
      <div v-if="exercise.type === 'you'">
        <FormTab2
          v-model="exercise.youtubeId"
          :read-only="readOnly"
        >
          <template
            v-if="errors.youtubeId"
            #error
          >
            <p class="help-message">
              {{ errors.youtubeId }}
            </p>
          </template>
        </FormTab2>
      </div>

      <div v-if="exercise.type === 'pdf'">
        <FormTab3
          v-model="file"
          :preview="filePreview"
          :read-only="readOnly"
        >
          }
          <template
            v-if="errors.file"
            #error
          >
            <p class="help-message">
              {{ errors.file }}
            </p>
          </template>
        </FormTab3>
      </div>
    </div>

    <div class="footerForm">
      <div
        v-if="!readOnly"
        class="formContent"
      >
        <SimpleButton
          class="save"
          @click="handlingSave"
          >Guardar</SimpleButton
        >
      </div>

      <EditInfo
        v-if="!isCreateForm"
        :created-at="exercise.creationTime"
        :created-by="createUserFullName"
        :updated-at="exercise.updateTime"
        :updated-by="updateUserFullName"
      />
      <div
        v-if="exercise.id"
        class="action-buttons"
      >
        <SimpleButton @click="copyExercise">Copiar este ejercicio</SimpleButton>

        <SimpleButton
          v-if="!readOnly"
          type="danger"
          @click="deleteExercise"
        >
          Eliminar este ejercicio
        </SimpleButton>
      </div>
    </div>
    <ErrorModal
      v-if="exerciseStore.isError"
      @close="exerciseStore.resetError"
    >
      <p>
        Este ejercicio no puede eliminarse porque forma parte de uno o más programas. Si no quieres utilizar más este
        ejercicio, puedes ponerlo en estado Desactivado y así no será posible escogerlo al confeccionar nuevos
        programas.
      </p>
      <SimpleButton @click="exerciseStore.resetError">Aceptar</SimpleButton>
    </ErrorModal>
  </div>
</template>

<script setup lang="ts">
import { watch, ref, onMounted, computed } from 'vue'
import { useExerciseStore } from '@/stores/professional/exercisesStore'
// import type { ExerciseData } from '@/types/professionalTypes'
import { getRouteParams, goToRoute, getServerFile, blobToFile, blobToUrl } from '@/composables/utils'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseInputThumbnail from '@/components/base/BaseInputThumbnail.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import ReturnText from '@/components/professionals/ReturnText.vue'
import SimpleSwitch from '@/components/professionals/SimpleSwitch.vue'
// import FormTab1 from "@/views/professionalViews/exercises/form/FormTab1.vue";
import FormTab2 from '@/views/professionalViews/exercises/form/FormTab2.vue'
import FormTab3 from '@/views/professionalViews/exercises/form/FormTab3.vue'
import EditInfo from '@/components/professionals/EditInfo.vue'
import Tooltip from '@/components/common/Tooltip.vue'
import Modal from '@/components/common/Modal.vue'
import ErrorModal from '@/components/modals/ErrorModal.vue'
import { useAuthStore } from '@/stores/authStore'
const authStore = useAuthStore()

const errors = ref({})

const exerciseStore = useExerciseStore()
const params = getRouteParams()
const isCreateForm = ref(true)
const openModal = ref(false)
const newTypeValue = ref(false)
const question = ref('')
const exercise = ref(null)
const thumbnail = ref(null)
const file = ref(null)
const showThumbnail = ref(false)
const readOnly = ref(false)

watch(exercise, (value) => clearErrorsFixed(value), { deep: true })
watch(file, (value) => (exercise.value.file = value), { deep: true })

const createUserFullName = computed(() => {
  if (!exercise.value) return ''
  const { firstName, lastName } = exercise.value.creationUser
  return `${firstName} ${lastName}`
})

const updateUserFullName = computed(() => {
  const { firstName, lastName } = exercise.value.updateUser
  return `${firstName} ${lastName}`
})

const isActive = computed({
  get() {
    return Boolean(exercise.value.isActive)
  },
  set(value) {
    exercise.value.isActive = Number(value)
  },
})

const isYouTubeType = computed({
  get() {
    return exercise.value.type === 'you'
  },
  set(value) {
    newTypeValue.value = value
    let modal = false
    if (value && (filePreview.value?.name || '').length) {
      modal = true
      question.value = 'Esta operación borrará el PDF actual.'
    } else if (!value && (exercise.value.youtubeId || '').length) {
      modal = true
      question.value = 'Esta operación borrará el ID de YouTube actual.'
    }

    if (!modal) exercise.value.type = newTypeValue.value ? 'you' : 'pdf'
    openModal.value = modal
  },
})

const closeModal = (apply) => {
  openModal.value = false
  if (apply) {
    if (newTypeValue.value) {
      exercise.value.file = null
      file.value = null
    } else {
      exercise.value.youtubeId = ''
    }
    exercise.value.type = newTypeValue.value ? 'you' : 'pdf'
  }
}

const isPublic = computed({
  get() {
    return exercise.value.isPublic === 0
  },
  set(value) {
    exercise.value.isPublic = value ? 0 : 1
  },
})

const filePreview = computed(() => {
  if (file.value?.name)
    return {
      url: file.value,
      name: file.value.name,
    }
  return {}
})

onMounted(async () => {
  isCreateForm.value = !params?.id

  exerciseStore.resetExercise()

  if (!isCreateForm.value) {
    await exerciseStore.loadExerciseDetails(Number(params.id))
  }

  exercise.value = exerciseStore.currentExercise
  if (
    exercise.value &&
    exercise.value.creationUser &&
    exercise.value.creationUser.id !== authStore.userData.id &&
    !authStore.isAdmin
  ) {
    readOnly.value = true
  }

  await loadThumbnail(exercise.value.thumbnailId)
  showThumbnail.value = true
  await loadPDF(exercise.value.pdfFile?.id, exercise.value.pdfFile?.fileName)
})

const loadThumbnail = async (thumbnailId: number) => {
  const imageBlob = await getServerFile(thumbnailId)
  if (imageBlob) {
    thumbnail.value = blobToUrl(imageBlob)
    exercise.value.thumbnail = blobToFile(imageBlob, 'thumbnail.PNG')
  }
}

const loadPDF = async (fileId: number, fileName: string) => {
  if (!fileId) return
  const fileBlob = await getServerFile(fileId)

  if (fileBlob) {
    file.value = blobToFile(fileBlob, fileName)
    exercise.value.file = file.value
  }
}

const setFileSelected = (data: any) => {
  exercise.value.thumbnail = data
}

const handlingSave = async () => {
  if (!validateForm()) return

  if (isCreateForm.value) {
    await exerciseStore.createExercise(exercise.value)
  } else {
    await exerciseStore.updateExercise(exercise.value)
  }
}

const validateForm = () => {
  if (!exercise.value.name) {
    errors.value.name = 'Este campo es obligario'
  }

  if (!exercise.value.points) {
    errors.value.points = 'Este campo es obligario'
  }

  if (exercise.value.points < 1 || exercise.value.points > 100) {
    errors.value.points = 'El valor debe estar entre 1 y 100'
  }

  if (exercise.value.type === 'pdf' && !exercise.value.file) {
    errors.value.file = 'Este campo es obligario'
  }

  if (exercise.value.type === 'you' && !exercise.value.youtubeId) {
    errors.value.youtubeId = 'Este campo es obligario'
  }

  return Object.keys(errors.value).length === 0
}

const clearErrorsFixed = (exercise) => {
  Object.keys(errors.value).forEach((key) => {
    if (!!exercise[key]) {
      delete errors.value[key]
    }
  })
}

const copyExercise = () => {
  exerciseStore.copyExercise(exercise.value.id)
}
const deleteExercise = async () => {
  await exerciseStore.deleteCurrentExercise()
  if (exerciseStore.isError) {
    return
  }
  goToRoute('professional_exercises')
}
</script>

<style lang="scss" scoped>
.exercisesForm {
  .switcher-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 0.5rem;
    position: relative;

    .SimpleSwitch {
      margin-top: 0.3rem;
    }

    .Tooltip {
      position: absolute;
      display: inline-block;
      right: -40px;
      bottom: 4px;
    }

    &.points {
      .Tooltip {
        top: 2.2rem;
        bottom: auto;
      }
    }
  }

  .commonForm,
  .footerForm {
    max-width: 1400px;
    padding: 2rem;
    margin: auto;
  }

  .commonForm {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 3rem;
    width: clamp(340px, 100%, 1400px);
    margin: auto;
    padding: 2rem 1rem;

    & > div {
      display: grid;
      align-content: flex-start;
      gap: $spacing-m;
    }
  }

  .tabs-content {
    background-color: $color-neutral-lightest;
    overflow: auto;

    & > div {
      width: clamp(340px, 100%, 1400px);
      margin: auto;
    }
  }

  .footerForm {
    @include footerForm;
  }

  .help-message {
    @include helpMessage;
  }

  .save {
    margin-left: auto;
  }

  .action-buttons {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  @include modalPreview;

  .Modal {
    :deep(.content) {
      max-width: 700px;
      margin: auto;
    }
    :deep(.body) {
      background-color: $color-neutral-lightest;
      padding: 2rem;
      border-radius: 0.5rem;
      display: flex;
      flex-direction: column;
    }
    h4 {
      margin: 0;
    }
    p {
      margin: 1rem 0;
      text-align: center;
    }
    .buttonContainer {
      text-align: center;

      .save {
        margin: 1rem 1rem 0;
      }
    }
  }
}
</style>
