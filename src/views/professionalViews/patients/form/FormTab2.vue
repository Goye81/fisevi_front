<template>
  <div class="FormTab2">
    <PatientResume />
    <div class="section">
      <div>
        <p class="title">Consejos nutricionales</p>
        <CheckBox
          key="Generalnutrition"
          v-model="nutrition.active"
          :disabled="readOnly"
        >
          <InputReadOnly
            name="nutritionFileNameGeneral"
            :value="nutrition.fileName"
            :allow-preview="nutrition.fileName.length > 0"
            @click="showModal(nutrition.file)"
          />
        </CheckBox>
        <CheckBox
          v-model="newItemsCheckbox.nutrition.active"
          :disabled="readOnly"
        >
          <BaseInputFile
            :key="'unf_' + updatesNutritionFile"
            v-model="newItemsCheckbox.nutrition.file"
            :file-preview="nutritionData"
            name="nutritionFile"
            accept="application/pdf"
            :error="getError('nutritionFile', newItemsCheckbox.nutrition.active)"
            :disabled="readOnly"
            @preview="showModal"
            @remove_file="removeNutritionFile"
          />
        </CheckBox>
        <div class="links">
          <CheckBox
            v-model="newItemsCheckbox.nutrition.linkActive"
            :disabled="readOnly"
          >
            <b>Enlace</b>
          </CheckBox>
          <BaseInput
            v-model="personalData.nutritionLinkName"
            :error="getError('nutritionLinkName', newItemsCheckbox.nutrition.linkActive)"
            label="Nombre:"
            name="linknutritionsName"
            :disabled="readOnly"
          />
          <BaseInput
            v-model="personalData.nutritionLink"
            :error="getError('nutritionLinkUrl', newItemsCheckbox.nutrition.linkActive)"
            label="URL:"
            name="linknutritionsUrl"
            :disabled="readOnly"
          />
        </div>
      </div>
      <div>
        <p class="title">Recomendaciones de actividad física</p>
        <CheckBox
          key="Generalnutrition"
          v-model="activity.active"
          :disabled="readOnly"
        >
          <InputReadOnly
            name="activityFileNameGeneral"
            :allow-preview="activity.fileName.length > 0"
            :value="activity.fileName"
            @click="showModal(activity.file)"
          />
        </CheckBox>
        <CheckBox
          v-model="newItemsCheckbox.activity.active"
          :disabled="readOnly"
        >
          <BaseInputFile
            :key="'uaf_' + updatesActivityFile"
            v-model="newItemsCheckbox.activity.file"
            :file-preview="activityData"
            name="activitysFile"
            accept="application/pdf"
            :error="getError('activityFile', newItemsCheckbox.activity.active)"
            :disabled="readOnly"
            @preview="showModal"
            @remove_file="removeActivityFile"
          />
        </CheckBox>
        <div class="links">
          <CheckBox
            v-model="newItemsCheckbox.activity.linkActive"
            :disabled="readOnly"
          >
            <b>Enlace</b>
          </CheckBox>
          <BaseInput
            v-model="personalData.activityLinkName"
            label="Nombre:"
            name="linkactivitysName"
            :disabled="readOnly"
            :error="getError('activityLinkName', newItemsCheckbox.activity.linkActive)"
          />
          <BaseInput
            v-model="personalData.activityLink"
            label="URL:"
            name="linkactivitysUrl"
            :disabled="readOnly"
            :error="getError('activityLink', newItemsCheckbox.activity.linkActive)"
          />
        </div>
      </div>
    </div>
    <div
      v-if="!readOnly"
      class="saveSection"
    >
      <SimpleButton @click="handlingSave">Guardar</SimpleButton>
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
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import CheckBox from '@/components/professionals/CheckBox.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import PatientResume from '@/components/professionals/PatientResume.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import BaseInputFile from '@/components/base/BaseInputFile.vue'
import InputReadOnly from '@/components/base/InputReadOnly.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import { blobToUrl, getServerFile, cleanString, getRouteParams } from '@/composables/utils'
import { validURL } from '@/composables/validator'
import Modal from '@/components/common/Modal.vue'
import { useToast } from 'vue-toastification'
const { loadGeneralAdvices, savePatientAdvices } = useProfessionalStore()
const store = useProfessionalStore()
const params = getRouteParams()
const toast = useToast()

defineProps({
  readOnly: { type: Boolean, default: false },
})

const nutrition = ref({
  file: {},
  fileName: '',
  active: false,
})

const activity = ref({
  file: {},
  fileName: '',
  active: false,
})

const newItemsCheckbox = ref({
  nutrition: {
    active: false,
    file: {},
    fileName: '',
    linkActive: false,
  },
  activity: {
    active: false,
    file: {},
    fileName: '',
    linkActive: false,
  },
})

const openModal = ref(false)
const saveAttempt = ref(false)
const updatesActivityFile = ref(0)
const updatesNutritionFile = ref(0)
const iframeSrc = ref('')

const personalData = computed({
  get() {
    return store.patientData.personalData
  },
  set(value) {
    store.setPatientData('personalData', value)
  },
})

const errorsData = ref({
  nutritionFile: '',
  nutritionLinkName: '',
  nutritionLinkUrl: '',
  activityFile: '',
  activityLink: '',
  activityLinkName: '',
})

const nutritionData = computed(() => ({
  url: newItemsCheckbox.value?.nutrition?.file,
  name: newItemsCheckbox.value?.nutrition?.fileName,
}))

const activityData = computed(() => ({
  url: newItemsCheckbox.value?.activity?.file,
  name: newItemsCheckbox.value?.activity?.fileName,
}))

const showModal = (data) => {
  iframeSrc.value = typeof data === 'object' ? blobToUrl(data) : data
  openModal.value = iframeSrc.value.length > 0
}

const closeModal = () => {
  openModal.value = false
}

const removeActivityFile = () => {
  personalData.value.activityFile = null
  newItemsCheckbox.value.activity.file = {}
}

const removeNutritionFile = () => {
  personalData.value.nutritionFile = null
  newItemsCheckbox.value.nutrition.file = {}
}

const getError = (key, showError = true) => {
  const data = {
    nutritionFile: newItemsCheckbox.value.nutrition.file,
    nutritionLinkName: personalData.value.nutritionLinkName,
    nutritionLinkUrl: personalData.value.nutritionLink,
    activityFile: newItemsCheckbox.value.activity.file,
    activityLinkName: personalData.value.activityLinkName,
    activityLink: personalData.value.activityLink,
  }

  if (errorsData.value[key]?.length && !data[key]?.length) return errorsData.value[key] || ''
  if (!saveAttempt.value || !showError) return ''

  const { activity, nutrition } = newItemsCheckbox.value

  return {
    nutritionFile: () =>
      nutrition.active && !data.nutritionFile?.name?.length && !personalData.value.nutritionFile
        ? 'El archivo es obligatorio'
        : '',
    nutritionLinkName: () =>
      nutrition.linkActive && !cleanString(data.nutritionLinkName).length ? 'El nombre es obligatorio' : '',
    nutritionLinkUrl: () => (nutrition.linkActive && !validURL(data.nutritionLinkUrl) ? 'La URL debe ser valida' : ''),
    activityFile: () =>
      activity.active && !data.activityFile?.name?.length && !personalData.value.activityFile
        ? 'El archivo es obligatorio'
        : '',
    activityLinkName: () =>
      activity.linkActive && !cleanString(data.activityLinkName).length ? 'El nombre es obligatorio' : '',
    activityLink: () => (activity.linkActive && !validURL(data.activityLink) ? 'La URL debe ser valida' : ''),
  }[key]()
}

const hasErrors = () => {
  errorsData.value = {
    nutritionFile: '',
    nutritionLinkName: '',
    nutritionLinkUrl: '',
    activityFile: '',
    activityLink: '',
    activityLinkName: '',
  }

  if (newItemsCheckbox.value.activity.active) {
    const { file } = newItemsCheckbox.value.activity
    if (!(file?.name || '').length && !personalData.value.activityFile)
      errorsData.value.activityFile = 'El archivo es obligatorio'
  }
  if (newItemsCheckbox.value.activity.linkActive) {
    const { activityLink, activityLinkName } = personalData.value
    if (!cleanString(activityLinkName).length) errorsData.value.activityLinkName = 'El nombre es obligatorio'
    if (!validURL(activityLink)) errorsData.value.activityLink = 'La URL debe ser valida'
  }
  if (newItemsCheckbox.value.nutrition.active) {
    const { file } = newItemsCheckbox.value.nutrition
    if (!(file?.name || '').length && !personalData.value.nutritionFile)
      errorsData.value.nutritionFile = 'El archivo es obligatorio'
  }
  if (newItemsCheckbox.value.nutrition.linkActive) {
    const { nutritionLink, nutritionLinkName } = personalData.value
    if (!cleanString(nutritionLinkName).length) errorsData.value.nutritionLinkName = 'El nombre es obligatorio'
    if (!validURL(nutritionLink)) errorsData.value.nutritionLinkUrl = 'La URL debe ser valida'
  }
  return Object.values(errorsData.value).some((error) => error.length)
}

const handlingSave = async () => {
  saveAttempt.value = true
  if (hasErrors()) return toast.error('Hay errores en el formulario, revise nuevamente')

  const activityFile = newItemsCheckbox.value.activity.file
  const nutritionFile = newItemsCheckbox.value.nutrition.file

  let payload = {
    generalActivity: activity.value.active ? 1 : 0,
    generalNutrition: nutrition.value.active ? 1 : 0,
    nutritionFile,
    activityFile,
    activityFileId: personalData.value.activityFile,
    nutritionFileId: personalData.value.nutritionFile,
    nutritionLink: personalData.value.nutritionLink,
    nutritionLinkName: personalData.value.nutritionLinkName,
    activityLink: personalData.value.activityLink,
    activityLinkName: personalData.value.activityLinkName,
  }

  if (nutritionFile?.name) {
    delete payload.nutritionFileId
  } else delete payload.nutritionFile

  if (activityFile?.name) {
    delete payload.activityFileId
  } else delete payload.activityFile

  if (!newItemsCheckbox.value.activity.active) {
    delete payload.activityFileId
    delete payload.activityFile
  }

  if (!newItemsCheckbox.value.activity.linkActive) {
    delete payload.activityLink
    delete payload.activityLinkName
  }

  if (!newItemsCheckbox.value.nutrition.active) {
    delete payload.nutritionFileId
    delete payload.nutritionFile
  }

  if (!newItemsCheckbox.value.nutrition.linkActive) {
    delete payload.nutritionLink
    delete payload.nutritionLinkName
  }

  const result = await savePatientAdvices(params.id, payload)
  if (result) {
    toast.clear()
    toast.success('Consejos del paciente guardados con éxito')
    clearForm()
  }
}

const clearForm = () => {
  if (!newItemsCheckbox.value.activity.active) {
    personalData.value.activityFile = null
    newItemsCheckbox.value.activity.file = {}
    newItemsCheckbox.value.activity.fileName = ''
    updatesActivityFile.value += 1
  }

  if (!newItemsCheckbox.value.nutrition.active) {
    personalData.value.nutritionFile = null
    newItemsCheckbox.value.nutrition.file = {}
    newItemsCheckbox.value.nutrition.fileName = ''
    updatesNutritionFile.value += 1
  }

  if (!newItemsCheckbox.value.activity.linkActive) {
    personalData.value.activityLink = ''
    personalData.value.activityLinkName = ''
  }

  if (!newItemsCheckbox.value.nutrition.linkActive) {
    personalData.value.nutritionLink = ''
    personalData.value.nutritionLinkName = ''
  }
}

onMounted(async () => {
  await loadGeneralAdvices()
  const { activityFileId, nutritionFileId, activityFileName, nutritionFileName } = store.generalAdvicesData
  if (activityFileId) {
    activity.value = {
      file: await getServerFile(activityFileId),
      fileName: activityFileName,
      active: personalData.value.generalActivity > 0,
    }
  }
  if (nutritionFileId) {
    nutrition.value = {
      file: await getServerFile(nutritionFileId),
      fileName: nutritionFileName,
      active: personalData.value.generalNutrition > 0,
    }
  }
  newItemsCheckbox.value.activity = {
    active: !!personalData.value?.activityFile,
    file: personalData.value?.activityFile ? await getServerFile(personalData.value.activityFile) : {},
    fileName: personalData.value.activityFileName,
    linkActive: (personalData.value.activityLink || '').length > 0,
  }
  newItemsCheckbox.value.nutrition = {
    active: !!personalData.value?.nutritionFile,
    file: personalData.value?.nutritionFile ? await getServerFile(personalData.value.nutritionFile) : {},
    fileName: personalData.value.nutritionFileName,
    linkActive: (personalData.value.nutritionLink || '').length > 0,
  }
})
</script>

<style lang="scss" scoped>
.FormTab2 {
  @include formGridConfig;
  @include modalPreview;

  .section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;

    & > div {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  }
  .title {
    font-size: 1.2rem;
    margin: 0.5rem 0;
  }
  .links {
    padding: 2rem;
    background-color: $color-neutral-lighter;
    margin-top: 1rem;
    b {
      user-select: none;
    }

    .CheckBox {
      margin-bottom: 1rem;
    }

    .BaseInput {
      padding: 0.5rem 2rem;
    }
  }
  .saveSection {
    grid-column-end: 3;
    @include saveSection;
  }
  .InputReadOnly {
    color: $color-primary;
  }

  .BaseInputFile {
    :deep(.help-message) {
      position: absolute;
      margin-top: 0rem;
    }
  }
}
</style>
