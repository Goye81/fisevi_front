<template>
  <div class="ProfileForm">
    <div class="body">
      <ReturnButton @click="$router.push({ name: 'patients_profile_index' })">Volver</ReturnButton>

      <h1 class="hail">Edición de perfil</h1>

      <p class="description">
        Tu nombre, apellidos, dirección de email y edad no los puedes cambiar. Si hay alguna errata en esos datos
        deberás decírselo a tus padres o ponerte en contacto con tu profesional de referencia.
      </p>

      <p class="your-avatar">Tu avatar</p>

      <div class="avatar-container">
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
        ref="$form"
        :key="formKey"
        :validation-schema="schema"
        @submit="onSubmit"
      >
        <div class="pass-container">
          <p class="set-password">Cambiar tu contraseña</p>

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

        <BaseButton
          class="save"
          shape="rounded"
          :is-submit="true"
        >
          Guardar contraseña
        </BaseButton>
      </Form>
    </div>
  </div>

  <Modal
    v-if="avatarModalVisible"
    size="full"
    :cover-header="false"
  >
    <Avatars
      :avatar-id="avatarId"
      :name="userName"
      @close="avatarModalVisible = false"
      @select-avatar="choseAvatar"
    />
  </Modal>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Form } from 'vee-validate'
import * as Yup from 'yup'
import { useAuthStore } from '@/stores/authStore'
import ReturnButton from '@/components/common/ReturnButton.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import Modal from '@/components/common/Modal.vue'
import Tag from '@/components/common/Tag.vue'
import Avatar from '@/components/common/Avatar.vue'
import Avatars from '@/components/common/Avatars.vue'

const authStore = useAuthStore()
const formKey = ref(0)
const avatarModalVisible = ref(false)
const schema = Yup.object().shape({
  password: Yup.string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .required('La contraseña es obligatoria'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Las contraseñas no coinciden')
    .required('La confirmación de la contraseña es obligatoria'),
})

const userName = computed(() => authStore.userData.shortName || '')
const avatarId = computed(() => authStore.userData.avatarId || 1)
const choseAvatar = async (id: number) => {
  // avatarId.value = id

  await authStore.changeUserData({ avatarId: id })
  avatarModalVisible.value = false
}

const onSubmit = async ({ password, confirmPassword }) => {
  await authStore.changeUserPassword(password, confirmPassword)

  clearForm()
}

const clearForm = () => {
  formKey.value += 1
}
</script>

<style lang="scss" scoped>
.ProfileForm {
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
    max-width: 35ch;
    margin: 0 auto;

    .hail {
      font-size: $font-size-2xl;
      color: $color-neutral-dark;
      font-weight: 600;
      color: $color-primary;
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
      font-size: 1rem;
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
          font-size: 1rem;
          color: $color-neutral-dark;

          &:nth-of-type(1) {
            margin-bottom: $spacing-s;
          }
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

      .save {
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
