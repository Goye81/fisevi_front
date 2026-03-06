<template>
  <div class="CompleteProfileView">
    <div
      v-if="!loading"
      :key="authStore.userData.id"
      class="body"
    >
      <img
        class="logo"
        src="@/assets/images/logos/logo.svg"
        alt="IMPaCT"
      />

      <h1 class="hail">{{ `Hola ${userName},` }}</h1>

      <p class="description">Por favor, antes de entrar en la aplicación rellena estos datos.</p>

      <p
        v-show="isPatient"
        class="your-avatar"
      >
        Tu avatar
      </p>

      <div
        v-if="isPatient"
        class="avatar-container"
      >
        <Avatar
          :avatar-id="avatarId"
          :name="userName"
          size="l"
        />

        <BaseButton
          class="pen"
          @click="avatarModalVisible = true"
        >
          <Tag class="pen2">
            <img
              src="@/assets/images/icons/edit.svg"
              alt=""
            />
          </Tag>
        </BaseButton>
      </div>

      <Form
        ref="form"
        :validation-schema="schema"
        @submit="onSubmit"
      >
        <div class="pass-container">
          <p>Establece tu contraseña</p>

          <BaseInput
            ref="password"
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
        </div>

        <div class="policies">
          <input
            id="policiesAccepted"
            v-model="policiesAccepted"
            type="checkbox"
          />

          <label for="policiesAccepted">
            Acepto las

            <a
              href="https://fisevi.com/aviso-legal/"
              target="_blank"
              >condiciones del servicio</a
            >
            y la
            <a
              href="https://fisevi.com/proteccion-de-datos/"
              target="_blank"
              >politica de privacidad</a
            >.
          </label>
        </div>

        <BaseButton
          class="access"
          :class="{ disabled: !policiesAccepted }"
          shape="rounded"
          :is-submit="true"
        >
          Enviar
        </BaseButton>
      </Form>
    </div>
  </div>

  <Modal
    v-if="avatarModalVisible"
    size="full"
    :cover-header="true"
  >
    <Avatars
      :avatar-id="avatarId"
      :name="userName"
      @close="avatarModalVisible = false"
      @select-avatar="choseAvatar"
    />
  </Modal>
  <TokenExpiredModal v-model="showExpiredModal" />
  <NoTokenModal v-model="showNoTokenModal" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { onBeforeMount, computed, ref, type Ref } from 'vue'
import { Form } from 'vee-validate'
import * as Yup from 'yup'
import { useAuthStore } from '@/stores/authStore'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import Modal from '@/components/common/Modal.vue'
import Tag from '@/components/common/Tag.vue'
import Avatar from '@/components/common/Avatar.vue'
import Avatars from '@/components/common/Avatars.vue'
import { capitalizeText, cleanString } from '@/composables/utils'
import TokenExpiredModal from '@/components/modals/patients/TokenExpiredModal.vue'
import NoTokenModal from '@/components/modals/patients/NoTokenModal.vue'

import { useToast } from 'vue-toastification'

const toast = useToast()

const route = useRoute()
const authStore = useAuthStore()

const form = ref()
const password: Ref<string | undefined> = ref('')
const policiesAccepted = ref(false)
const avatarId = ref(1)
const token: string | null = ref(null)
const loading = ref(true)
const showExpiredModal = ref(false)
const showNoTokenModal = ref(false)

const schema = Yup.object().shape({
  password: Yup.string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .required('La contraseña es obligatoria'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Las contraseñas no coinciden')
    .required('La confirmación de la contraseña es obligatoria'),
})
const avatarModalVisible = ref(false)

onBeforeMount(async () => {
  if (authStore.isAuthenticated) {
    authStore.logoutWithoutRedirect()
  }
  token.value = decodeURI(route.params.token)
  await authStore.checkCompleteProfileToken(token.value)
  if (authStore.tokenIsError === true) openModal()
  loading.value = false
})

const userName = computed(() => {
  const firstName = cleanString(authStore.userData.firstName || '').split(' ')[0]
  const lastName = cleanString(authStore.userData.lastName || '').split(' ')[0]
  return capitalizeText(`${firstName} ${lastName}`)
})

const isPatient = computed(() => authStore.userData.type === 'pat')

const choseAvatar = (id: number) => {
  avatarId.value = id
  avatarModalVisible.value = false
}

const onSubmit = async (values: any) => {
  if (!policiesAccepted.value) {
    toast.clear()
    toast.error('Debes aceptar las condiciones del servicio y la política de privacidad')
    return
  }

  await authStore.register({ ...values, avatarId: avatarId.value ?? 1, token: token.value })
}

const openModal = () => {
  if (authStore.tokenErrorType === 'expired') {
    showExpiredModal.value = true
    return
  }
  if (authStore.tokenErrorType === 'not-found') {
    showNoTokenModal.value = true
    return
  }
}
</script>

<style lang="scss" scoped>
.CompleteProfileView {
  padding: $spacing-xl;
  display: grid;
  align-content: center;
  height: 100%;

  p {
    margin: 0;
  }

  .body {
    display: grid;
    justify-items: center;
    align-items: center;
    // gap:
    height: 100%;
    max-width: 80ch;
    margin: 0 auto;

    .logo {
      max-width: 150px;
    }

    .hail {
      font-size: 25px;
      color: $color-neutral-dark;
      font-weight: 400;
      margin-bottom: $spacing-2xs;
    }

    .description {
      text-align: center;
      max-width: 400px;
      padding: 0 2rem;
      color: $color-neutral-mid-darker;
      margin-bottom: $spacing-l;
    }

    .your-avatar {
      // font-size: 20px;
      color: $color-neutral-dark;
      text-align: center;
      margin-bottom: $spacing-xs;
    }

    .avatar-container {
      position: relative;
      margin-bottom: $spacing-2xl;

      .Avatar {
        z-index: 1;
      }

      .pen {
        position: absolute;
        padding: 0;
        margin: 0;
        bottom: 0;
        right: 0;
        background: none;

        .pen2 {
          background-color: transparent;
          padding: 0;
          display: grid;
          z-index: 2;
        }
      }
    }

    form {
      margin: 0 auto;
      max-width: 600px;
      width: 100%;
      border-radius: 5px;

      .pass-container {
        background-color: white;
        padding: 2rem;
        display: flex;
        flex-direction: column;
        margin-bottom: $spacing-xl;

        p {
          text-align: center;
          font-size: 0.9rem;
          color: $color-neutral-dark;

          &:nth-of-type(1) {
            margin-bottom: $spacing-s;
          }
        }
      }

      .policies {
        display: flex;
        align-items: flex-start;
        gap: $spacing-xs;
        margin: auto;
        margin-bottom: $spacing-xl;
        font-size: 0.9rem;
        max-width: 350px;

        input[type='checkbox'] {
          // todo - move to base component or app.scss

          /* Add if not using autoprefixer */
          -webkit-appearance: none;
          appearance: none;
          /* For iOS < 15 to remove gradient background */
          background-color: #fff;
          /* Not removed via appearance */
          margin: 0;
          display: grid;
          place-content: center;
        }

        input[type='checkbox'] {
          appearance: none;
          background-color: #fff;
          margin: 0;
          font: inherit;
          color: currentColor;
          width: 24px;
          height: 20px;
          border: 1px solid $color-neutral-mid-dark;
          border-radius: 3px;
          transform: translateY(-0.075em);
          position: relative;
          overflow: hidden;

          &:hover {
            border-color: $color-primary;
            cursor: pointer;
          }

          &::before {
            content: '';
            position: absolute;
            inset: 0;
            box-shadow: inset 0 0 0 transparent;
            transition: 120ms all ease-in-out;
            border-radius: 5px;
          }

          &:checked {
            border-color: $color-primary;

            &::before {
              box-shadow: inset 0 0 1px 3px #fff;
              background-color: $color-primary;
            }
          }
        }

        a {
          color: $color-primary;
          white-space: nowrap;
        }
      }

      .BaseInput {
        @include loginButton;
        position: relative;

        &:has(.help-message:not(:empty)) {
          margin-bottom: 15px;
        }

        &:nth-of-type(1) {
          margin-bottom: $spacing-2xl;
        }

        &:nth-of-type(2) {
          margin-bottom: $spacing-s;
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

        &.disabled {
          opacity: 0.5;
          filter: grayscale(1);
          pointer-events: none;
        }
      }
    }
  }
}
</style>
