<template>
  <div
    ref="modal"
    class="Modal"
    :class="[`size--${size}`, { 'cover-header': coverHeader }]"
    @click="close"
  >
    <div class="content">
      <div
        v-if="modalHeader"
        class="header"
      >
        {{ modalTitle }}
        <BaseButton
          class="closeButton"
          @click="emit('close')"
        >
          <icon icon="fa-times" />
        </BaseButton>
      </div>

      <div class="body">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'

defineProps({
  size: {
    type: String,
    default: 'xl',
    validator: (value: string) => ['sm', 'xl', 'full'].includes(value),
  },

  modalHeader: {
    //* Para mostrar el header del modal
    type: Boolean,
    default: false,
  },

  modalTitle: {
    //* Para mostrar un texto en el modal
    type: String,
    default: '',
  },

  coverHeader: {
    //* Para cubrir el header principal de la pagina
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const modal = ref<HTMLElement | null>(null)

onMounted(() => {
  if (modal.value?.style.display !== 'none') {
    removeParentScroll()
  }

  initObserver()
})

onUnmounted(() => {
  addParentScroll()
})

const initObserver = () => {
  const observer = new MutationObserver((mutationList) => {
    mutationList.forEach((mutation) => {
      if (mutation.attributeName === 'style') {
        if (mutation.target.style.display === 'none') {
          addParentScroll()
        }

        if (mutation.target.style.display === '') {
          removeParentScroll()
        }
      }
    })
  })

  observer.observe(modal.value, { attributes: true })
}

const removeParentScroll = () => {
  document.body.style.overflowY = 'hidden'
}
const addParentScroll = () => {
  document.body.style.overflowY = 'auto'
}

const close = (e: MouseEvent) => {
  if ((e.target as Element).classList?.contains('Modal')) {
    emit('close')
  }
}
</script>

<style scoped lang="scss">
.Modal {
  position: fixed;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &.cover-header {
    max-height: 100vh;
    top: 0;
    z-index: 20;
  }

  &:not(.cover-header) {
    max-height: calc(100vh - 4rem);
    top: 4rem;
    z-index: 9;
  }

  &.size {
    &--xl {
      padding: 2rem;

      .content {
        width: 100%;
        height: 100%;
        max-width: 1200px;
        margin: auto;
        background: #fff;
      }
    }

    &--full {
      .content {
        background-image: url('@/assets/images/backgrounds/background.svg');
        background-repeat: no-repeat;
        background-position: center;
        background-size: cover;
      }
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    height: 100%;

    .header {
      border-radius: 0.3rem 0.3rem 0 0;
      background-color: #d9e0e8;
      padding: 0.5rem 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 500;
      user-select: none;

      .closeButton {
        background-color: white;
        padding: 0.25rem 0.4rem;
        border-radius: 100%;
        color: $color-danger;
        border: 1px solid $color-danger;
        cursor: pointer;
        margin-left: auto;
      }
    }

    .body {
      overflow-y: auto;
      flex: 1;
      @include bodyWidth;
      display: grid;
    }
  }
}
</style>
