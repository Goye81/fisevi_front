<template>
  <div class="advicesView">
    <div class="container">
      <div class="content">
        <div>
          <p class="title">Consejos nutricionales</p>
          <BaseInputFile
            v-model="adviceFile"
            name="advice"
            accept="application/pdf"
            :disabled="readOnly"
            :file-preview="adviceData"
            @preview="showModal"
            @remove_file="removeAdviceFile()"
          />
        </div>
        <div>
          <p class="title">Recomendaciones de actividad física</p>
          <BaseInputFile
            v-model="recomendationFile"
            name="recomendation"
            accept="application/pdf"
            :disabled="readOnly"
            :file-preview="recomendationData"
            @preview="showModal"
            @remove_file="removeRecomendationFile()"
          />
        </div>
      </div>
      <div
        v-if="filesCompleted && !readOnly"
        class="buttonContainer"
      >
        <SimpleButton @click="handlingSave">Guardar</SimpleButton>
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
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import BaseInputFile from '@/components/base/BaseInputFile.vue'
import Modal from '@/components/common/Modal.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import { getServerFile } from '@/composables/utils'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '@/stores/authStore'
const { saveGeneralAdvices, loadGeneralAdvices } = useProfessionalStore()
const authStore = useAuthStore()
const store = useProfessionalStore()
const toast = useToast()

const openModal = ref(false)
const iframeSrc = ref('')
const adviceFile = ref({})
const recomendationFile = ref({})

const adviceData = computed(() => ({
  url: adviceFile.value?.file,
  name: adviceFile.value?.fileName,
}))

const readOnly = computed(() => !authStore.isAdmin)

const recomendationData = computed(() => ({
  url: recomendationFile.value?.file,
  name: recomendationFile.value?.fileName,
}))

const filesCompleted = computed(
  () =>
    (adviceFile.value?.name || adviceFile.value?.fileName?.length) &&
    (recomendationFile.value?.name || recomendationFile.value?.fileName?.length)
)

const showModal = (data) => {
  openModal.value = true
  iframeSrc.value = data
}
const closeModal = () => {
  openModal.value = false
}

const handlingSave = async () => {
  toast.clear()
  const successText = 'Consejos y recomendaciones guardados con éxito'
  if (adviceFile.value?.name || recomendationFile.value?.name) {
    const payload: { nutritionFile?: File; activityFile?: File } = {}

    if (adviceFile.value?.name) payload.nutritionFile = adviceFile.value
    if (recomendationFile.value?.name) payload.activityFile = recomendationFile.value

    const response = await saveGeneralAdvices(payload)
    if (response?.advice?.id) toast.success(successText)
  } else toast.success(successText)
}

const removeAdviceFile = () => (adviceFile.value.fileName = '')
const removeRecomendationFile = () => (recomendationFile.value.fileName = '')

onMounted(async () => {
  await loadGeneralAdvices()
  const { activityFileId, nutritionFileId, activityFileName, nutritionFileName } = store.generalAdvicesData
  if (nutritionFileId) {
    adviceFile.value.file = await getServerFile(nutritionFileId)
    adviceFile.value.fileName = nutritionFileName
  }
  if (activityFileId) {
    recomendationFile.value.file = await getServerFile(activityFileId)
    recomendationFile.value.fileName = activityFileName
  }
})
</script>

<style lang="scss" scoped>
.advicesView {
  @include professionalPageStructure;
  @include modalPreview;

  .title {
    font-size: 1.2rem;
    margin: 0.5rem 0;
  }

  .container {
    min-height: calc(100vh - 4rem - 2px);

    .content {
      display: flex;
      gap: 3rem;
      max-width: 1400px;
      margin: auto;

      & > div {
        width: 100%;
        max-width: 400px;
      }
    }

    .buttonContainer {
      margin: 3rem auto 1rem;
      text-align: right;
    }
  }
}
</style>
