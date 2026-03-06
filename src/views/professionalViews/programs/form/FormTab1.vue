<template>
  <div class="FormTab1">
    <div class="formRow">
      <div class="formColumn">
        <BaseInput
          v-model="innerValue.name"
          label="Nombre:"
          name="name"
          :error="getError('name')"
          :disabled="readOnly"
          maxlength="100"
        />
        <SimpleTextArea
          v-model="innerValue.description"
          label="Descripción:"
          name="description"
          :error="getError('description')"
          :disabled="readOnly"
          maxlength="255"
        />
        <BaseInput
          v-model="innerValue.category"
          label="Categoría:"
          name="category"
          :error="getError('category')"
          :disabled="readOnly"
          maxlength="30"
        />
        <div class="switch-with-tooltip">
          <SimpleSwitch
            v-model="isPrivate"
            label="Visibilidad:"
            :options="['Privado', 'Público']"
            :disabled="readOnly"
          />
          <Tooltip
            message="Los programas públicos son visibles por otros profesionales y pueden asignárselos a sus pacientes o copiarlos y adaptarlos a sus necesidades"
          />
        </div>
        <div class="switch-with-tooltip">
          <SimpleSwitch
            v-model="isActive"
            label="Estado:"
            :options="['Activo', 'Desactivado']"
            :disabled="readOnly"
          />
          <Tooltip message="Los programas desactivados no pueden asignarse a pacientes" />
        </div>
        <div class="levelContainer">
          Niveles estables:
          <span
            :class="{ active: isReady }"
            class="booleanBadge"
          >
            {{ isReady ? 'Sí' : 'No' }}
          </span>
          <Tooltip
            message="Si todavía hay algún error en la pestaña Niveles, el programa no se considera estable
             y no puede ser asignado a ningún/a paciente."
          />
        </div>
        <div v-show="!loadingSessionData && params.id">
          <ExcelGenerator :options="excelOptions">Exportar todas las sesiones</ExcelGenerator>
        </div>
      </div>
      <div class="formColumn">
        <BaseInputThumbnail
          v-show="showThumbnail"
          v-model="innerValue.thumbnail"
          label="Miniatura:"
          name="thumbnail"
          :image="urlImage"
          image-class="program_default"
          :disabled="readOnly"
          @remove_file="removeThumbnail"
        />
        <BaseInputFile
          id="materialFile"
          v-model="innerValue.file"
          warning="Es recomendable indicar el material necesario para ayudar a los/as pacientes"
          label="Material necesario (PDF):"
          :file-preview="fileData"
          name="file"
          :disabled="readOnly"
          @preview="showModal"
          @remove_file="removePdf"
        />
      </div>
    </div>
    <div class="footerForm">
      <div class="formContent">
        <SimpleButton
          v-if="!readOnly"
          @click="handlingSave"
          >Guardar</SimpleButton
        >
      </div>
      <EditInfo
        v-show="innerValue.creationTime"
        :created-at="innerValue.creationTime"
        :created-by="createUserFullName"
        :updated-at="innerValue.updateTime"
        :updated-by="updateUserFullName"
      />
      <div
        v-if="params.id > 0"
        class="programOptions"
      >
        <SimpleButton @click="handlingCopy"> Copiar este programa </SimpleButton>
        <SimpleButton
          v-if="!readOnly"
          type="danger"
          @click="handlingRemove"
        >
          Eliminar este programa
        </SimpleButton>
      </div>
    </div>

    <Modal
      v-show="openModal"
      size="xl"
      :modal-header="true"
      @close="closeModal"
    >
      <iframe
        v-if="iframeSrc.length"
        :src="iframeSrc + '#toolbar=0&navpanes=0'"
      ></iframe>
    </Modal>
    <ErrorModal
      v-if="programsStore.isError"
      @close="programsStore.isError = false"
    >
      <p>
        Este programa no puede eliminarse porque ha sido asignado a uno/a o más pacientes. Si no quieres utilizar más
        este programa, puedes ponerlo en estado Desactivado y así ya no será posible asignárselo a pacientes.
      </p>
      <SimpleButton @click="programsStore.isError = false">Aceptar</SimpleButton>
    </ErrorModal>
  </div>
</template>

<script setup lang="ts">
import SimpleSwitch from '@/components/professionals/SimpleSwitch.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import EditInfo from '@/components/professionals/EditInfo.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseInputFile from '@/components/base/BaseInputFile.vue'
import BaseInputThumbnail from '@/components/base/BaseInputThumbnail.vue'
import { getRouteParams, goToRoute, blobToUrl, getFileName, dateTimeFormat } from '@/composables/utils'
import { computed, onMounted, ref } from 'vue'
import { useProgramStore } from '@/stores/professional/programsStore'
import type { ProgramData } from '@/types/professionalTypes'
import SimpleTextArea from '@/components/base/SimpleTextArea.vue'
import { validateAllForm } from '@/composables/validator'
import { useToast } from 'vue-toastification'
import Tooltip from '@/components/common/Tooltip.vue'
import Modal from '@/components/common/Modal.vue'
import ErrorModal from '@/components/modals/ErrorModal.vue'
import ExcelGenerator from '@/components/common/ExcelGenerator.vue'
const toast = useToast()
// const { createProgram, updateProgram, deleteProgram, loadSessionsData, copyProgram, isError } = useProfessionalStore()
const programsStore = useProgramStore()
const params = getRouteParams()

const emit = defineEmits(['update:programData'])
const props = defineProps({
  programData: { type: Object as ProgramData, default: () => ({}) },
  readOnly: { type: Boolean, default: false },
  showThumbnail: { type: Boolean, default: false },
})
const loadingSessionData = ref(true)
const openModal = ref(false)
const iframeSrc = ref('')
const sessionsData = ref([])
const errorsData = ref({
  name: '',
  description: '',
  category: '',
  thumbnail: '',
})
const excelOptions = computed(() => ({
  tables: [
    {
      name: 'DATOS PROGRAMA',
      key: 'programData',
      cells: [
        { name: '', key: 'title' },
        { name: '', key: 'value' },
      ],
    },
    {
      name: 'SESIONES',
      key: 'sessions',
      header:
        'Nota: las sesiones sin valoración de el/la paciente, sin percepciones, corresponden a retos que el/la ' +
        'paciente realizó parcialmente en la aplicación.',
      cells: [
        { name: 'Email paciente', key: 'email' },
        { name: 'Apellidos paciente', key: 'lastName' },
        { name: 'Nombre paciente', key: 'firstName' },
        { name: 'Cuándo', key: 'date' },
        { name: 'Duración (segundos)', key: 'duration' },
        { name: 'Nivel', key: 'level' },
        { name: 'Percepción de esfuerzo antes de comenzar el reto', key: 'effortLvlBefore' },
        { name: 'Percepción de esfuerzo al finalizar el reto', key: 'effortLvlAfter' },
        { name: '¿Cuál ha sido el ejercicio que más te ha cansado?', key: 'bestExercise' },
        { name: '¿Cuál ha sido el ejercicio que te ha resultado más difícil?', key: 'worstExercise' },
        { name: '¿Qué ejercicio aeróbico estás realizando esta semana?', key: 'aerobicExercise' },
      ],
    },
  ],
  sourceData: {
    programData: [
      { title: 'Nombre', value: innerValue.value.name },
      { title: 'Descripción', value: innerValue.value.description },
      { title: 'Categoría', value: innerValue.value.category },
      { title: 'ID en IMPaCT', value: innerValue.value.id },
    ],
    sessions: sessionsData.value.map((session) => ({
      ...session,
      date: dateTimeFormat(session.date),
      duration: session.duration,
    })),
  },
  sheetName: 'Sesiones',
  merges: [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 1 } },
    { s: { r: 6, c: 0 }, e: { r: 6, c: 1 } },
    { s: { r: 7, c: 0 }, e: { r: 7, c: 10 } },
  ],
  fileName: getFileName(`Sesiones del programa ${innerValue.value.name}`),
}))
const innerValue = computed({
  get() {
    return props.programData
  },
  set(value) {
    emit('update:programData', value)
  },
})
const isReady = computed(() => innerValue.value.isReady === 1)
const isPrivate = computed({
  get() {
    return innerValue.value.isPublic === 0
  },
  set(value) {
    innerValue.value.isPublic = value ? 0 : 1
  },
})
const isActive = computed({
  get() {
    return innerValue.value.isActive === 1
  },
  set(value) {
    innerValue.value.isActive = value ? 1 : 0
  },
})
const createUserFullName = computed(() => {
  const { creationUser } = innerValue.value
  return `${creationUser?.firstName} ${creationUser?.lastName}`
})

const updateUserFullName = computed(() => {
  const { updateUser } = innerValue.value
  return `${updateUser?.firstName} ${updateUser?.lastName}`
})
const urlImage = computed(() =>
  typeof innerValue.value.thumbnailImage === 'object'
    ? blobToUrl(innerValue.value.thumbnailImage)
    : innerValue.value.thumbnailImage
)
const fileData = computed(() => ({
  url: innerValue.value.pdf,
  name: innerValue.value.pdfFile?.fileName,
}))
const hasErrors = () => {
  errorsData.value = {
    name: '',
    description: '',
    category: '',
  }

  const payload = {
    ...innerValue.value,
    thumbnail: innerValue.value.thumbnail?.name || innerValue.value.thumbnailId ? {} : undefined,
  }

  const messages = validateAllForm(payload, {
    name: {
      required: { value: true, message: 'El nombre es obligatorio' },
    },
    description: {
      required: { value: true, message: 'La descripción es obligatoria' },
    },
    category: {
      required: { value: true, message: 'La categoría es obligatoria' },
    },
  })

  if (messages.length) {
    messages.forEach(([key, message]) => {
      errorsData.value[key] = message
    })
    toast.error('Hay errores en el formulario, revise nuevamente')
    return true
  }
  return false
}

const removeThumbnail = () => (innerValue.value.thumbnailId = null)
const removePdf = () => (innerValue.value.pdfFile = {})

const handlingSave = async () => {
  if (hasErrors()) return ''

  const payload = {
    name: innerValue.value.name,
    description: innerValue.value.description,
    category: innerValue.value.category,
    isPublic: innerValue.value.isPublic,
    isActive: innerValue.value.isActive,
  }

  if (innerValue.value.file?.name) payload.file = innerValue.value.file
  if (innerValue.value.thumbnail?.name) payload.thumbnail = innerValue.value.thumbnail
  if (innerValue.value.pdfFile?.id) payload.pdfId = innerValue.value.pdfFile.id
  if (innerValue.value.thumbnailId) payload.thumbnailId = innerValue.value.thumbnailId

  if (innerValue.value.id > 0) {
    const response = await programsStore.updateProgram(innerValue.value.id, payload, true)
    if (response?.program?.id) {
      toast.success('Programa actualizado con éxito')
    }
  } else {
    const response = await programsStore.createProgram(payload, true)
    if (response?.program?.id) {
      toast.success('Programa creado con éxito')
      goToRoute('professional_programs')
    }
  }
}
const getError = (key) => {
  const data = innerValue.value

  if (errorsData.value[key]?.length && key === 'thumbnail') {
    if (data.thumbnail?.name?.length || data.thumbnailId) return ''
    return errorsData.value[key] || ''
  }
  if (errorsData.value[key]?.length && !data[key]?.length) return errorsData.value[key] || ''
  if (!innerValue.value?.id) return ''

  return {
    name: () => (data.name.length ? '' : 'El nombre es obligatorio'),
    description: () => (data.description.length ? '' : 'La descripción es obligatoria'),
    category: () => (data.category.length ? '' : 'La categoría es obligatoria'),
  }[key]()
}
const showModal = (data) => {
  openModal.value = true
  iframeSrc.value = data
}
const closeModal = () => {
  openModal.value = false
}
const handlingCopy = () => {
  programsStore.copyProgram(params.id)
}
const handlingRemove = async () => {
  await programsStore.deleteProgram(params.id)
  if (programsStore.isError) {
    return
  }
  goToRoute('professional_programs')
}
onMounted(async () => {
  if (params.id) {
    loadingSessionData.value = true
    sessionsData.value = await programsStore.loadSessionsData(params.id)
  }
  loadingSessionData.value = false
})
</script>

<style lang="scss" scoped>
.FormTab1 {
  .formRow {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 2rem 5rem;

    .formColumn {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;

      .SimpleSwitch {
        max-width: 300px;
        margin-top: 0.3rem;
      }

      .levelContainer {
        margin: 1rem 0 0;
        display: flex;
        align-items: center;

        .booleanBadge {
          background-color: $color-danger;
          padding: 0.25rem 1rem;
          margin: 0 0.5rem;
          border-radius: 1rem;
          user-select: none;

          &.active {
            background-color: $color-primary;
            color: $color-neutral-lightest;
          }
        }
      }
    }
  }

  .switch-with-tooltip {
    display: flex;
    align-items: center;
    gap: 1rem;

    .SimpleSwitch {
      width: 80%;
    }

    .Tooltip {
      margin-top: 5%;
    }
  }

  .footerForm {
    @include footerForm;

    .formContent {
      display: flex;
      gap: 5rem;
      margin-left: -2rem;
      justify-content: flex-end;
    }

    .EditInfo {
      margin-left: -2rem;
      margin-right: -2rem;
      margin-top: 2rem;
    }
  }

  .programOptions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: 1rem;
    margin-left: -2rem;
  }

  #materialFile {
    max-width: 400px;
  }

  @include modalPreview;
}
</style>
