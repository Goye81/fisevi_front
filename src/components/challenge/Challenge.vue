<template>
  <div class="Challenge">
    <div class="header">
      <ReturnButton @click="emit('close')">Volver</ReturnButton>

      <ProgressBar :progress="progress" />

      <h1 class="title">{{ challenge.name }}</h1>
    </div>

    <component
      :is="currentComponent"
      class="content"
      :pdf-file="challenge.pdfFile"
      :youtube-id="challenge.videoId"
      @submit="sendRating"
    />

    <BaseButton
      v-if="challenge.type !== 'rating'"
      shape="rounded"
      @click="emit('next-exercise')"
    >
      Continuar
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import ReturnButton from '@/components/common/ReturnButton.vue'
import ProgressBar from '@/components/common/ProgressBar.vue'
import FileViewer from '@/components/challenge/FileViewer.vue'
import YoutubeViewer from '@/components/challenge/YoutubeViewer.vue'
import RatingForm from '@/components/challenge/RatingForm.vue'
import { computed } from 'vue'

const COMPONENTS = {
  pdf: FileViewer,
  you: YoutubeViewer,
  rating: RatingForm,
}

const props = defineProps({
  challenge: {
    type: Object,
    required: true,
  },

  progress: {
    type: Number,
    required: true,
  },
})

const currentComponent = computed(() => {
  return COMPONENTS[props.challenge.type] ?? FileViewer
})

const emit = defineEmits(['close', 'next-exercise', 'send-rating'])

const sendRating = (values) => {
  emit('send-rating', values)
}
</script>

<style scoped lang="scss">
.Challenge {
  padding: $spacing-xl;
  display: grid;
  align-content: flex-start;
  gap: $font-spacing-m;

  .header {
    display: grid;
    justify-items: center;
    gap: $font-spacing-m;

    .ProgressBar {
      max-width: 500px;
    }

    .title {
      margin: 0;
    }
  }

  .content {
    max-width: 800px;
    margin: auto;
    width: 100%;
  }

  .BaseButton {
    justify-self: center;
  }
}
</style>
