<script setup lang="ts">
import { ref } from 'vue'
import * as Yup from 'yup'
import { Form } from 'vee-validate'
import { useAuthStore } from '@/stores/authStore'
import { goToRoute } from '@/composables/utils'

import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import Tag from '@/components/common/Tag.vue'

const authStore = useAuthStore()

const form = ref()
const schema = Yup.object().shape({
  email: Yup.string().email('Escriba un email válido').required('El email es obligatorio'),
  password: Yup.string().required('La contraseña es obligatoria'),
})

const onSubmit = async (values: any) => {
  await authStore.login(values.email, values.password)
}
</script>

<template>
  <div class="HomeView">
    <div class="body">
      <img
        class="logo"
        src="@/assets/images/logos/logo.svg"
        alt="IMPaCT"
      />

      <h1 class="description">
        Aplicación web gamificada de telerehabilitación de pacientes pediátricos con antecedente de cardiopatía
        congénita.
      </h1>

      <img
        class="gym"
        src="@/assets/images/gym/gym.svg"
        alt="image"
      />

      <h2 class="subtitle">Inicio de sesión</h2>

      <Form
        ref="form"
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
                src="@/assets/images/icons/user.svg"
                alt=""
              />
            </Tag>
          </template>
        </BaseInput>

        <BaseInput
          name="password"
          type="password"
          placeholder="Contraseña"
        >
          <template #before>
            <Tag>
              <img
                src="@/assets/images/icons/lock.svg"
                alt=""
              />
            </Tag>
          </template>
        </BaseInput>

        <BaseButton
          class="access"
          :is-submit="true"
          shape="rounded"
        >
          Entrar
        </BaseButton>

        <a
          class="forgot_pass"
          @click="goToRoute('main_forgotPassword')"
        >
          Olvidé mi contraseña
        </a>
      </Form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.HomeView {
  height: 100%;
  background-size: cover; // ?
  display: grid;
  align-content: center;
  padding: $font-spacing-l;

  .body {
    display: grid;
    justify-items: center;
    align-items: center;
    // gap: $font-spacing-xl;
    margin: 0 auto;
    max-width: 500px;

    img.logo {
      margin-bottom: $font-spacing-l;
      max-width: 150px;
    }

    .description {
      font-size: $font-size-m;
      font-weight: 400;
      margin: 0;
      margin-bottom: $font-spacing-l;
      text-align: center;
      color: $color-neutral-mid-darker;
      max-width: 35ch;
    }

    img.gym {
      width: 170px;
      margin-bottom: $font-spacing-l;
    }

    .subtitle {
      font-size: $font-size-l;
      font-weight: normal;
      color: $color-neutral-dark;
      margin: 0;
      margin-bottom: $font-spacing-m;
    }

    form {
      width: 100%;
      max-width: 300px;
      display: grid;
      gap: $spacing-l;

      .BaseInput {
        @include loginButton;

        &:has(.help-message:not(:empty)) {
          margin-bottom: 15px;
        }

        :deep(.input) {
          height: 30px;
        }

        :deep(.help-message) {
          margin: unset;
          width: 85%;
          white-space: normal;
          left: 1.5rem;
          background-position: top 10px left 10px;
        }
      }

      .access {
        margin: 0 auto;
        padding: $spacing-xs $spacing-xl;
      }

      .forgot_pass {
        color: $color-primary;
        margin: 0 auto;
        text-decoration: underline;
        font-size: 0.9rem;
        cursor: pointer;
      }
    }
  }
}
</style>
