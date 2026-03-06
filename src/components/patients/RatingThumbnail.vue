<template>
  <button
    class="RatingThumbnail"
    @click="$emit('click')"
  >
    <img :src="ratingThumbnail" />
    <p class="name">Valoración del reto</p>
    <!-- <div class="stars">
      <icon icon="fas fa-star"></icon>
      <icon icon="far fa-star-half-stroke"></icon>
      <icon icon="far fa-star"></icon>
    </div>

    <div class="stripes" /> -->
  </button>
</template>

<script setup lang="ts">
import ratingThumbnail from '@/assets/images/challenge/valoracion.jpg'

defineEmits(['click'])
</script>

<style scoped lang="scss">
.RatingThumbnail {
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
