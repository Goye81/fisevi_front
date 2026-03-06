<template>
  <button
    class="ExerciseThumbnail"
    @click="$emit('click')"
  >
    <img :src="exercise.thumbnail" />
    <p class="name">{{ exercise.name }}</p>
  </button>
</template>

<script setup lang="ts">
defineEmits(['click'])

defineProps({
  exercise: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.ExerciseThumbnail {
  all: unset;
  position: relative;
  height: 150px;
  border-radius: 5px;
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  box-shadow: $shadow-s;

  &:hover {
    cursor: pointer;
    img {
      transform: scale(1.05);
      filter: brightness(1.05);
    }

    .name {
      padding-left: $spacing-l;
    }
  }

  img,
  .name {
    transition: all 0.3s ease-in-out;
  }

  img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  .name {
    margin: 0;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    top: 30%;
    display: grid;
    align-items: center;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 100%);
    color: white;
    padding: $font-spacing-m;
  }
}
</style>
