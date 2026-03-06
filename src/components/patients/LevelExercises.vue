<template>
  <div class="LevelExercises">
    <p class="weeks">
      <span class="image">
        <img
          class="medal"
          src="@/assets/images/icons/medal.svg"
        />

        <span class="order">{{ order }}</span>
      </span>

      <span>{{ title }}</span>
    </p>

    <div
      v-if="exercises.length"
      class="exercises"
    >
      <ExerciseThumbnail
        v-for="(exercise, j) in exercises"
        :key="j"
        :exercise="exercise"
        :class="{ locked: level.finishedAt === null && j > (level.fileId ? 1 : 0) }"
        @click="
          $emit('open-exercise', {
            levelId: level.id,
            index: exercise.index,
            isFile: exercise.isFile,
            pdfFile: exercise.pdfFile || '',
          })
        "
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { getUrlImage, getCurrentDateFormat, loadItemsWithThumbnail } from '@/composables/utils'
import ExerciseThumbnail from '@/components/patients/ExerciseThumbnail.vue'

defineEmits(['open-exercise', 'open-rating'])

const props = defineProps({
  level: {
    type: Object,
    default: () => {},
  },

  order: {
    type: Number,
    required: true,
  },
})

const exercises = ref([])
onMounted(async () => {
  const defaultThumbnail = getUrlImage('@/assets/images/backgrounds/exercise-default-img.png')
  let exerciseList = await loadItemsWithThumbnail(props.level.exercises, defaultThumbnail)
  if (props.level.fileId) {
    exerciseList = [
      {
        id: 0,
        name: 'Explicación del reto',
        pdfFile: props.level.file,
        thumbnail: getUrlImage('@/assets/images/backgrounds/background_explanation.svg'),
        type: 'pdf',
        isFile: true,
        finishedAt: getCurrentDateFormat(),
      },
      ...exerciseList,
    ]
  }
  exercises.value = exerciseList
})

const title = computed(() => {
  if (props.level.weeks === 1) return `Semana ${props.level.intervalWeeks}`

  return `Semanas ${props.level.intervalWeeks}`
})
</script>

<style scoped lang="scss">
.LevelExercises {
  p {
    margin: 0;
  }

  .image {
    position: relative;

    .order {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: $font-size-s;
      font-weight: 600;
      color: #fff;
    }
  }

  .weeks {
    padding: $spacing-xs 0;
    margin-bottom: $spacing-s;
    font-weight: 500;
    font-size: $font-size-l;
    display: flex;
    align-items: center;
    gap: $font-spacing-xs;

    img.medal {
      height: $font-size-2xl;
    }
  }

  .exercises {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: $spacing-m;

    .ExerciseThumbnail.locked {
      opacity: 0.8;
      filter: grayscale(100%);
      pointer-events: none;
    }
  }
}
</style>
