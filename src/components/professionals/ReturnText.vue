<template>
  <p
    class="ReturnText"
    @click="emit('click')"
  >
    <icon
      class="icon"
      icon="fa-angle-left"
    />
    <span>Volver</span>
  </p>
</template>

<script setup lang="ts">
const emit = defineEmits(['click'])
</script>

<style lang="scss" scoped>
.ReturnText {
  position: relative;
  margin: 1rem 2rem;
  padding-left: 1rem;
  width: fit-content;
  cursor: pointer;
  color: $color-danger;
  font-size: 1rem;
  display: flex;
  align-items: center;

  .icon {
    position: absolute;
    left: 0;
    transition: left 100ms linear;
  }

  &:hover {
    .icon {
      left: -0.25rem;
    }
    span {
      text-decoration: underline;
    }
  }
}
</style>
