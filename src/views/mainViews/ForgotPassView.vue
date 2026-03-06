<script setup lang="ts">
import * as Yup from 'yup'
import { Form } from 'vee-validate'
import { useAuthStore } from '@/stores/authStore'
import { goToRoute } from '@/composables/utils'

import ReturnButton from '@/components/common/ReturnButton.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import Tag from '@/components/common/Tag.vue'

const authStore = useAuthStore()

const schema = Yup.object().shape({
  email: Yup.string().email('El email no es válido').required('El email es obligatorio'),
})

const onSubmit = async (values: any) => {
  await authStore.forgotPassword(values.email)
}
</script>

<template>
  <div class="ForgotPassView">
    <div class="body">
      <ReturnButton @click="goToRoute('main_login')" />

      <h1 class="title">Olvidé mi contraseña</h1>

      <p class="description">
        Si olvidaste tu contraseña o tu email, puedes recuperar el acceso a tu perfil rellenando este formulario. Te
        enviaremos un email con instrucciones de cómo cambiar tu contraseña.
      </p>

      <Form
        :validation-schema="schema"
        @submit="onSubmit"
      >
        <BaseInput
          name="email"
          type="text"
          placeholder="Email"
        >
          <template #before>
            <Tag>
              <img
                src="@/assets/images/icons/mail.svg"
                alt=""
              />
            </Tag>
          </template>
        </BaseInput>

        <BaseButton
          class="recover"
          shape="rounded"
          :is-submit="true"
        >
          Enviar
        </BaseButton>
      </Form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ForgotPassView {
  height: 100%;
  display: grid;
  align-content: center;
  padding: $font-spacing-l;

  .body {
    display: grid;
    justify-items: center;
    align-items: center;
    // gap: $font-spacing-xl;
    margin: 0 auto;

    .ReturnButton {
      margin-bottom: $font-spacing-l;
    }

    .title {
      margin: 0;
      margin-bottom: $font-spacing-l;
      font-size: $font-size-l;
      font-weight: normal;
      color: $color-neutral-dark;
    }

    .description {
      margin: 0;
      margin-bottom: $font-spacing-l;
      font-size: $font-size-m;
      text-align: center;
      color: $color-neutral-mid-darker;
      max-width: 35ch;
    }

    form {
      width: 100%;
      max-width: 300px;
      display: grid;
      gap: $spacing-l;

      .BaseInput {
        position: relative;

        .help-message:not(:empty) {
          margin-bottom: $spacing-xl;
        }

        &:after {
          content: '';
          position: absolute;
          top: $font-spacing-xl;
          right: 0;
          width: calc(100% - 35px);
          background-color: $color-neutral-dark;
          height: 1px;
        }

        :deep(.input) {
          border-radius: 0;
          border: none;
          box-shadow: none;
          background-color: transparent;
          height: 25px;
          display: flex;
          gap: 0.5rem;

          label {
            border: none;
          }

          input {
            background-color: #cee;
            border-radius: 3px;
            padding: $font-spacing-s;
            font-size: 0.9rem;
            flex: 1;
          }
        }

        .Tag {
          padding: 0;
        }
      }

      .recover {
        margin: 0 auto;
        padding: $spacing-xs $spacing-xl;
      }
    }
  }
}
</style>
