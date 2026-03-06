<template>
  <div class="MedalPanel">
    <h1 class="title">¡Enhorabuena, además has coseguido una medalla!</h1>

    <div
      v-for="(medal, index) in medals"
      :key="'medal' + index"
      class="medalContainer"
    >
      <img
        :src="medal.imageUrl"
        :alt="medal.name"
      />
      <div>
        <p class="medal-name">{{ medal.name }}</p>
        <p class="medal-desc">{{ medal.description }}</p>
      </div>
    </div>

    <SimpleButton @click="emit('click')">Aceptar</SimpleButton>
  </div>
</template>

<script setup lang="ts">
import SimpleButton from '@/components/common/SimpleButton.vue'

const emit = defineEmits(['click'])
defineProps({
  medals: { type: Array, default: () => [] },
})
</script>

<style lang="scss" scoped>
.MedalPanel {
  @include achievementPanel;
  .medalContainer {
    display: grid;
    grid-template-columns: 10rem auto;
    align-items: center;
    text-align: left;
    max-width: calc(10rem + 470px);
    margin: 2rem auto 0;

    .medal-name {
      color: $color-neutral-darker;
      padding-bottom: 0.5rem;
    }

    .medal-desc {
      max-width: 470px;
      font-size: 1rem;
    }

    @media (max-width: $md + 'px') {
      grid-template-columns: 1fr;
      max-width: 470px;
      padding: 0 2rem;
      img {
        height: 10rem;
        margin: auto;
      }
      .medal-name {
        display: none;
      }
      .medal-desc {
        text-align: center;
      }
    }
  }
}
</style>
