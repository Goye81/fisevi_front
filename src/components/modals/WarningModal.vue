<script setup lang="ts">
import { onMounted } from 'vue'
import BaseButton from '../base/BaseButton.vue'

const emit = defineEmits(['close'])

const closebyEscape = (event: any) => {
  if (event.key === 'Escape') {
    close()
  }
}

const closeByX = (event: any) => {
  const classList = event.target.classList.value.split(' ')

  if (classList.some((targetClass: any) => ['WarningModal', 'close-button'].includes(targetClass))) {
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
  <div class="WarningModal">
    <div class="modal">
      <div class="modal-header">
        <BaseButton
          class="close-button"
          @click="closeByX"
          ><img
            class="close"
            src="@/assets/images/icons/close.svg"
            alt="close"
          />
        </BaseButton>
      </div>
      <div class="modal-body">
        <img
          class="warning"
          src="@/assets/images/icons/warning.svg"
          alt="aviso"
        />
        <p class="description-title">Aviso Importante</p>
        <p class="description">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et
          dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet
          clita kasd gubergren, no sea takimata
        </p>
        <BaseButton
          class="accept-button"
          shape="rounded"
          @click="close"
        >
          Aceptar
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.WarningModal {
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

    .icon {
      width: 100px;
      height: 100px;
      margin: 20px auto;
    }

    .description-title {
      font-size: 1.1rem;
      text-align: center;
      color: $color-neutral-dark;
      margin: 0;
    }

    .description {
      font-size: 1.1rem;
      line-height: 1.5;
      text-align: center;
      color: $color-neutral-mid-darker;
      margin: 0;
    }

    .accept-button {
      padding: 10px 25px 10px 25px;
    }
  }
}
</style>
