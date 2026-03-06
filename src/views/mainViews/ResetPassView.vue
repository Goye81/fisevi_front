<script setup lang="ts">
import { onBeforeMount, ref } from 'vue'
import { Form } from 'vee-validate'
import * as Yup from 'yup'
import { useRoute } from 'vue-router'
import router from '@/router'

defineEmits(['toggle-view', 'home'])

import BaseButton from '../../components/base/BaseButton.vue'
import BaseInput from '../../components/base/BaseInput.vue'
import Tag from '../../components/common/Tag.vue'

import { useAuthStore } from '@/stores/authStore'

const route = useRoute()
const authStore = useAuthStore()

const token = ref(decodeURI(route.params.token as string))

const schema = Yup.object().shape({
  password: Yup.string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .required('La contraseña es obligatoria'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Las contraseñas no coinciden')
    .required('La confirmación de la contraseña es obligatoria'),
})

const onSubmit = async (values: any) => {
  await authStore.changePassword(values.password, values.confirmPassword, token.value)
}

onBeforeMount(async () => {
  if (authStore.isAuthenticated) {
    authStore.logoutWithoutRedirect()
  }
  await authStore.checkResetPassToken(token.value)
  if (authStore.tokenIsError === true) {
    router.push({ name: 'main_login' })
  }
})
</script>

<template>
  <div class="ResetPassView">
    <div class="body">
      <img
        class="logo"
        src="@/assets/images/logos/logo.svg"
        alt="IMPaCT"
      />
      <a class="title"> Restablece tu contraseña </a>
      <Form
        :validation-schema="schema"
        @submit="onSubmit"
      >
        <p>Contraseña nueva</p>
        <BaseInput
          ref="password"
          name="password"
          type="password"
          placeholder="Introduce tu contraseña"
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
        <p>Repite la contraseña</p>
        <BaseInput
          name="confirmPassword"
          type="password"
          placeholder="Repite tu contraseña"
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
          class="change"
          shape="rounded"
          :is-submit="true"
          @click="() => $emit('toggle-view', 'home')"
        >
          Cambiar
        </BaseButton>
      </Form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ResetPassView {
  // background-image: url('@/assets/images/backgrounds/background.svg');

  .body {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 97vh;
    max-width: 50vw;
    margin-left: 22%;
    padding-top: 2%;

    .title {
      font-size: 1.2rem;
      margin-top: 1rem;
      color: $color-neutral-dark;
    }

    .logo {
      max-width: 150px;
    }

    .description {
      margin-top: 20px;
      font-size: 15px;
      text-align: center;
      color: $color-neutral-mid-darker;
      max-width: 40ch;
    }

    form {
      display: flex;
      flex-direction: column;
      margin: 2rem auto 0;
      justify-content: space-between;

      p {
        text-align: center;
        margin: 0;
        font-size: 0.9rem;
        color: $color-neutral-dark;
      }

      .BaseInput {
        height: auto;
        margin-bottom: 3rem;
        margin-top: 10px;

        &:after {
          content: '';
          position: absolute;
          bottom: -5px;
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
            font-family: $font-family-primary;
            font-size: 0.9rem;
            flex: 1;
          }

          .before:not(:empty) {
            border-right: none;
            max-height: 100%;
          }
        }

        .Tag {
          padding: 0;
        }
      }

      .change {
        margin: 20px auto;
        padding: 10px 25px 10px 25px;
      }
    }
  }
}
</style>
