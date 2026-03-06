<template>
  <div class="ProgramHeader">
    <Banner
      :image="program.thumbnail"
      :title="program.name"
    >
      <div>
        <p>
          <span>Inicio: </span>
          <span>{{ program.startAt }}</span>
        </p>

        <p v-if="program.finishAt">
          <span>Fin: </span>
          <span>{{ program.finishAt }}</span>
        </p>
      </div>
    </Banner>

    <div class="description">
      <p>{{ program.description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import Banner from '@/components/common/Banner.vue'

defineProps({
  program: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.ProgramHeader {
  margin-bottom: 2rem;
  border-bottom: 1px solid $color-neutral-mid-dark;

  .Banner {
    p {
      display: flex;
      gap: $font-spacing-xs;
    }
  }

  .description {
    margin: 0;
    padding: $spacing-m 0;
    color: $color-neutral-mid-darker;
  }
}
</style>
