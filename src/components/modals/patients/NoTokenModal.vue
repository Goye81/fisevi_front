<template>
  <div class="NoTokenModal">
    <BaseModal
      v-model="innerValue"
      :size="'sm'"
      padding="2rem"
      title="Token no encontrado"
    >
      <div class="formContent">
        <div class="face"></div>
        <span>
          Lo sentimos pero el enlace que has utilizado es erróneo. Si no puedes continuar, deberás decírselo a tus
          padres o ponerte en contacto con tu profesional de referencia.<br />
          Si simplemente quieres entrar en la aplicación pulsa el botón “Aceptar”. La dirección de la aplicación es:
          <a :href="frontUrl">{{ frontDomain }}</a></span
        >
        <SimpleButton @click="closeModal">Aceptar</SimpleButton>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import BaseModal from '@/components/base/BaseModal.vue'
import { computed, ref, watch } from 'vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import router from '@/router'

const frontUrl = ref(process.env.FRONTEND_URL)
const frontDomain = ref(process.env.FRONT_DOMAIN)

const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  modelValue: { type: Boolean, default: true },
})

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const closeModal = () => {
  innerValue.value = false
}

watch(innerValue, (newValue) => {
  if (!newValue) {
    router.push({ name: 'main_login' })
  }
})
</script>

<style lang="scss" scoped>
.NoTokenModal {
  .formContent {
    display: flex;
    flex-direction: column;
  }
  .formContent {
    gap: 3rem;

    .face {
      background-image: url('@/assets/images/icons/error.svg');
      background-repeat: no-repeat;
      background-size: contain;
      background-position: center;
      width: 4rem;
      height: 4rem;
      margin: auto;
    }

    span {
      text-align: center;
      color: $color-neutral;
    }

    .SimpleButton {
      align-self: center;
    }
  }
}
</style>
