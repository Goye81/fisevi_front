<template>
  <div class="YoutubeViewer">
    <YouTube
      v-if="isValid && youtubeId"
      :src="youtubeId"
    />
  </div>
</template>

<script setup lang="ts">
import YouTube from 'vue3-youtube'
import { computed } from 'vue'

const props = defineProps({
  youtubeId: {
    type: String,
    required: true,
  },
})

const isValid = computed(() => /^[A-Za-z0-9_-]{11}$/.test(`${props.youtubeId}`))
</script>

<style scoped>
.YoutubeViewer {
  display: grid;
  place-content: center;
  background-color: #000;
}
</style>
