<template>
  <div
    class="Banner"
    :style="{ 'background-image': `var(--bg-linear-gradient), url(${image})` }"
  >
    <h1 class="title">{{ title }}</h1>

    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.Banner {
  min-height: min(40vw, 270px);
  padding: $spacing-l 2rem;
  background-size: cover;
  background-position: center;
  color: #fff;
  border-radius: 5px;

  .title {
    font-size: clamp($font-size-xl, 5vw, $font-size-3xl);
  }
}
</style>
