<template>
  <div
    v-if="!loading"
    class="professionalsForm"
  >
    <ReturnText @click="goToRoute('professional_list')" />
    <div class="contentData">
      <div class="row">
        <div class="col">
          <div class="switch-tooltip">
            <SimpleSwitch
              :key="professionalData.isActive"
              v-model="isActive"
              label="Estado:"
            />
            <Tooltip message="Las personas profesionales desactivadas no pueden iniciar sesión en la aplicación" />
          </div>
          <div class="switch-tooltip">
            <SimpleSwitch
              :key="professionalData.type"
              v-model="rolType"
              label="Tipo:"
              :options="['Profesional', 'Administrador']"
            />
            <Tooltip
              message="Las personas administradoras pueden registrar nuevos/as profesionales y administradores/as"
            />
          </div>
          <div>
            <BaseInput
              v-model="professionalData.firstName"
              :value="professionalData.firstName"
              label="Nombre:"
              name="firstName"
              required
              maxlength="50"
            />
            <p
              v-if="errors.firstName"
              class="help-message"
            >
              {{ errors.firstName }}
            </p>
          </div>
          <div>
            <BaseInput
              v-model="professionalData.lastName"
              :value="professionalData.lastName"
              label="Apellidos:"
              name="lastName"
              required
              maxlength="50"
            />
            <p
              v-if="errors.lastName"
              class="help-message"
            >
              {{ errors.lastName }}
            </p>
          </div>
        </div>
        <div class="col">
          <div>
            <BaseInput
              v-model="professionalData.email"
              :value="professionalData.email"
              label="Email:"
              type="email"
              name="email"
              required
              maxlength="255"
            />
            <p
              v-if="errors.email"
              class="help-message"
            >
              {{ errors.email }}
            </p>
            <SimpleButton
              v-if="professionalData.isReady === 0 && professionalData.id"
              @click="sendConfirmationEmail"
            >
              Enviar otro email de Bienvenida
            </SimpleButton>
          </div>
          <div>
            <BaseSelect
              :key="'hid_' + hospitalId + '_hl' + hospitalOptions.length"
              v-model="hospitalId"
              :value="hospitalId + ''"
              :options="hospitalOptions"
              label="Hospital:"
              name="hospitalId"
              required
              :grouped-options="true"
            />
            <p
              v-if="errors.hospitalId"
              class="help-message"
            >
              {{ errors.hospitalId }}
            </p>
          </div>
        </div>
      </div>
      <div class="saveSection">
        <SimpleButton @click="saveData">Guardar</SimpleButton>
      </div>
      <EditInfo
        v-show="params.id && professionalData.creationTime"
        :key="professionalData.id"
        :created-at="professionalData.creationTime"
        :created-by="creationUser"
        :updated-at="professionalData.updateTime"
        :updated-by="updateUser"
      />
      <!-- <div
        v-show="params.id"
        class="removeSection"
      >
        <SimpleButton
          type="danger"
          @click="deleteProfessional"
          >Eliminar este profesional</SimpleButton
        >
      </div> -->
    </div>
  </div>
</template>

<script setup lang="ts">
import Tooltip from '@/components/common/Tooltip.vue'
import ReturnText from '@/components/professionals/ReturnText.vue'
import { getRouteParams, goToRoute } from '@/composables/utils'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import EditInfo from '@/components/professionals/EditInfo.vue'
import SimpleSwitch from '@/components/professionals/SimpleSwitch.vue'
import { onMounted, ref, type Ref, computed, watch } from 'vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import type { ProfessionalData } from '@/types/professionalTypes'
import type { Option } from '@/types'
import { useHospitalStore } from '@/stores/professional/hospitalsStore'
import { isValidEmail } from '@/composables/utils'
const hospitalStore = useHospitalStore()
const store = useProfessionalStore()
const params = getRouteParams()

const professionalData: Ref<ProfessionalData> = ref({
  firstName: '',
  lastName: '',
  type: 'pro',
  email: '',
  hospitalId: null,
  isActive: 1,
})

const sendConfirmationEmail = () => {
  store.resendConfirmationEmail(professionalData.value.id)
}

const errors = ref({})
watch(professionalData, (value) => clearErrorsFixed(value), { deep: true })

const hospitalOptions: Ref<Option[]> = ref([])
const loading = ref(true)

const updateUser = computed(() => {
  if (!professionalData.value.updateUser) return
  return `${professionalData.value.updateUser.firstName} ${professionalData.value.updateUser.lastName}`
})

const creationUser = computed(() => {
  if (!professionalData.value.creationUser) return
  return `${professionalData.value.creationUser.firstName} ${professionalData.value.creationUser.lastName}`
})

const hospitalId = computed({
  get() {
    if (professionalData.value.hospitalId && typeof professionalData.value.hospitalId === 'object')
      return professionalData.value.hospitalId.id
    return professionalData.value.hospitalId
  },
  set(value) {
    professionalData.value.hospitalId = value
  },
})

const rolType = computed({
  get() {
    return (
      !professionalData.value.type ||
      ((professionalData.value.type && professionalData.value.type === 'pro') as boolean)
    )
  },
  set(value) {
    professionalData.value.type = value ? 'pro' : 'adm'
  },
})

const isActive = computed({
  get() {
    return professionalData.value.isActive === 1
  },
  set(value) {
    professionalData.value.isActive = value ? 1 : 0
  },
})

const saveData = async () => {
  if (!validateForm()) return
  params.id
    ? store.updateProfessionals(params.id, {
        firstName: professionalData.value.firstName,
        lastName: professionalData.value.lastName,
        type: professionalData.value.type,
        email: professionalData.value.email,
        hospitalId:
          typeof professionalData.value.hospitalId === 'object'
            ? professionalData.value.hospitalId.id
            : professionalData.value.hospitalId,
        isActive: professionalData.value.isActive,
      })
    : store.createProfessionals(professionalData.value)
}

// const deleteProfessional = () => {
//   store.deleteProfessionals(params.id)
// }

onMounted(async () => {
  if (params.id) {
    professionalData.value = store.professionalSelected.id
      ? store.professionalSelected
      : await store.loadProfessionalDetails(params.id)
  }

  if (hospitalStore.hospitalsListData.length < 1) {
    await hospitalStore.loadHospitalsData()
  }
  hospitalOptions.value = store.hospitalSelectOptions
  loading.value = false
})

const validateForm = () => {
  if (!professionalData.value.firstName) {
    errors.value.firstName = 'El nombre es obligatorio'
  }

  if (!professionalData.value.lastName) {
    errors.value.lastName = 'El apellido es obligatorio'
  }

  if (!professionalData.value.email) {
    errors.value.email = 'El email es obligatorio'
  }

  if (professionalData.value.email && !isValidEmail(professionalData.value.email)) {
    errors.value.email = 'El email no es válido'
  }

  if (!professionalData.value.hospitalId) {
    errors.value.hospitalId = 'El hospital es obligatorio'
  }

  return Object.keys(errors.value).length === 0
}

const clearErrorsFixed = (exercise) => {
  Object.keys(errors.value).forEach((key) => {
    if (!!exercise[key]) {
      delete errors.value[key]
    }
  })
}
</script>

<style lang="scss" scoped>
.professionalsForm {
  .contentData {
    background-color: $color-neutral-lightest;
    min-height: calc(100% - 4rem);
    padding: 2rem 0;

    .row,
    .saveSection,
    .EditInfo {
      width: clamp(340px, 100%, 1400px);
      padding: 1rem;
      margin: auto;
    }

    .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;

      .col {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
    }

    .saveSection {
      display: flex;
      justify-content: flex-end;
    }
  }

  .switch-tooltip {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;

    .SimpleSwitch {
      width: 90%;
      margin-bottom: 0;
    }
  }
  .help-message {
    @include helpMessage;
  }
}
</style>
