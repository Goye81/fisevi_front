<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView class="AppView" />
</template>

<style lang="scss" scoped>
.AppView {
  background-image: url('@/assets/images/backgrounds/background.svg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  width: 100vw;
  // min-width: 360px;
  min-height: 100vh;
  display: grid;
  align-items: flex-start;
}
</style>
