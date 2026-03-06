<script setup lang="ts">
import { onMounted } from 'vue'
import BaseButton from '../base/BaseButton.vue'

const emit = defineEmits(['close'])

const closebyEscape = (event: any) => {
  if (event.key === 'Escape') {
    close()
  }
}

const close = () => {
  emit('close')
}

onMounted(() => {
  document.removeEventListener('keydown', closebyEscape)
  document.addEventListener('keydown', closebyEscape)
})
</script>

<template>
  <div class="ErrorModal">
    <div class="modal">
      <div class="modal-header">
        <BaseButton
          class="close-button"
          @click="close"
          ><img
            class="close"
            src="@/assets/images/icons/close.svg"
            alt="close"
          />
        </BaseButton>
      </div>
      <div class="modal-body">
        <div class="face"></div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ErrorModal {
  position: fixed;
  $spacing: 0px;
  top: $spacing;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
  z-index: 20;
  display: grid;
  place-items: center;
  overflow: hidden;
  max-height: calc(100vh - #{$spacing});
  backdrop-filter: blur(3px) grayscale(0.6);

  .modal {
    display: grid;
    grid-template-rows: auto 1fr;
    grid-template-areas: 'header' 'body';
    max-width: 740px;
    width: 90vw;
    height: auto;
    margin: 0 auto;
    border-radius: 6px;
    background: #fff;
    box-shadow:
      0 15px 25px hsla(0, 0%, 0%, 0.15),
      0 5px 10px hsla(0, 0%, 0%, 0.5);
    max-height: 90vh;
    overflow-y: hidden;
  }

  .modal-header {
    grid-area: header;
    display: flex;
    align-items: center;
    background-color: #d9e0e8;
    text-align: center;
    height: 30px;

    .close-button {
      font-family: Arial, Helvetica, sans-serif;
      text-decoration: none;
      background-color: #fff;
      font-size: 1rem;
      line-height: 1;
      cursor: pointer;
      border: solid 1px $color-danger;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: auto;
      margin-right: 0.3rem;
      padding: 0;
    }
  }

  .modal-body {
    padding: 3rem 2rem;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: hsl(210, 14%, 97%);
    color: hsl(210, 11%, 22%);
    display: flex;
    gap: 2rem;
    width: 100%;

    &:v-deep > * {
      width: 100%;
      height: 100%;
    }

    .face {
      background-image: url('@/assets/images/icons/error.svg');
      background-repeat: no-repeat;
      background-size: contain;
      background-position: center;
      width: 4rem;
      height: 4rem;
      margin: auto;
    }
  }
}
</style>
