<template>
  <div class="TokenExpiredModal">
    <BaseModal
      v-model="innerValue"
      :size="'sm'"
      padding="2rem"
      title="Token expirado"
    >
      <div class="formContent">
        <div class="face"></div>
        <span>
          Lo sentimos, pero el enlace que has utilizado ya ha caducado. Expira al de {{ tokenExpireTime }} horas de
          recibirlo por email. Si necesitas otro, deberás decírselo a tus padres o ponerte en contacto con tu
          profesional de referencia.
        </span>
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

const tokenExpireTime = ref(process.env.JWT_VERIFY_EMAIL_EXPIRATION_HOURS)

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
.TokenExpiredModal {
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
