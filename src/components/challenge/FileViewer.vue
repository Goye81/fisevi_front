<template>
  <div
    ref="root"
    class="FileViewer"
  >
    <iframe></iframe>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getServerFile, blobToFile } from '@/composables/utils'

const props = defineProps({
  pdfFile: {
    type: Object,
    required: true,
  },
})

const root = ref(null)
const fileVisible = ref(false)

onMounted(async () => {
  const file = await loadPDF(props.pdfFile.id, props.pdfFile.fileName)
  loadPreview(file)
})

const loadPDF = async (fileId: number, fileName: string) => {
  const fileBlob = await getServerFile(fileId)
  if (!fileBlob) throw new Error('File not found')

  return blobToFile(fileBlob, fileName)
}

const loadPreview = (value: Blob | File) => {
  fileVisible.value = false

  const reader = new FileReader()
  const $iframe = root.value.querySelector('iframe')
  reader.onload = (e) => {
    $iframe.src = e.target.result

    fileVisible.value = true
  }

  if (value) {
    reader.readAsDataURL(value)
  }
}
</script>

<style scoped lang="scss">
.FileViewer {
  display: flex;
  min-height: 400px;
  height: 60vh;

  iframe {
    all: unset;
    flex: 1;
  }
}
</style>
