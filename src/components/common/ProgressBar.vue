<template>
  <div class="ProgressBar">
    <div
      class="progress"
      :style="{ width: `${progress}%` }"
    />
  </div>
</template>

<script setup lang="ts">
defineProps({
  progress: {
    type: Number,
    required: true,
    validator: (value: number) => value >= 0 && value <= 100,
  },
})
</script>

<style scoped lang="scss">
.ProgressBar {
  width: 100%;
  height: 15px;
  background-color: $color-neutral-light;
  border-radius: 50px;

  .progress {
    height: 100%;
    background-color: $color-primary-light;
    background: linear-gradient(0, $color-primary, $color-primary-light);
    border-radius: 50px;
    transition: all 0.3s ease-in-out;
  }
}
</style>
