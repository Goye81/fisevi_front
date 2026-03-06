<template>
  <div
    class="ExerciseCard"
    :style="{
      backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 100%), url(${item.thumbnail})`,
    }"
  >
    <span>{{ item.name }}</span>
    <p
      v-if="allowRemove"
      class="removeExercise"
      @click="removeExercise"
    >
      <icon icon="fa-trash"></icon> <span>Eliminar</span>
    </p>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['remove'])
const props = defineProps({
  item: {
    type: Object,
    default: () => ({}),
  },
  allowRemove: {
    type: Boolean,
    default: true,
  },
})

const removeExercise = () => {
  const { id } = props.item
  emit('remove', id)
}
</script>

<style lang="scss" scoped>
.ExerciseCard {
  position: relative;
  display: flex;
  align-items: center;
  height: 10rem;
  padding: 1rem;
  margin-bottom: 2rem;
  color: $color-neutral-lightest;
  word-break: break-word;
  background-position: center;
  background-size: cover;
  border-radius: 5px;
  user-select: none;

  .removeExercise {
    position: absolute;
    margin: 0;
    inset: auto auto -1.7rem 0;
    color: $color-danger;
    cursor: pointer;

    span {
      margin-left: 0.5rem;
      text-decoration: underline;
    }
  }
}
</style>
