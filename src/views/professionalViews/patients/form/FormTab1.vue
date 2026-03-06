<template>
  <div class="FormTab1">
    <div class="section personalInfo">
      <PatientResume />
      <div class="details">
        <SimpleSwitch
          v-model="isActive"
          label="Estado:"
          :disabled="readOnly"
        />
        <BaseInput
          v-model="personalData.firstName"
          :error="getError('firstName')"
          label="Nombre:"
          name="name"
          :disabled="readOnly"
          maxlength="50"
        />
        <BaseInput
          v-model="personalData.lastName"
          :error="getError('lastName')"
          label="Apellidos:"
          name="lastname"
          :disabled="readOnly"
          maxlength="50"
        />
        <div>
          <BaseInput
            v-model="personalData.email"
            :error="getError('email')"
            label="Email:"
            name="email"
            type="email"
            :disabled="readOnly"
            maxlength="255"
          />
          <SimpleButton
            v-if="personalData.isReady === 0 && !readOnly"
            @click="sendConfirmationEmail"
          >
            Enviar otro email de Bienvenida
          </SimpleButton>
        </div>
      </div>
      <div class="details">
        <BaseInput
          v-model="personalData.userId"
          label="ID:"
          name="userId"
          :disabled="readOnly"
          maxlength="100"
        />
        <SimpleSwitch
          v-model="gender"
          label="Sexo:"
          :options="['Hombre', 'Mujer']"
          :disabled="readOnly"
        />
        <div class="dateInput">
          <label>Fecha de nacimiento:</label>
          <VueDatePicker
            v-model="personalData.birthDate"
            uid="birthDate"
            type="date"
            :max-date="new Date()"
            :min-date="getMinDate()"
            :enable-time-picker="false"
            :auto-apply="true"
            locale="es-Es"
            week-start="1"
            format="yyyy-MM-dd"
            :disabled="readOnly"
          />
          <p
            v-show="!validDate(personalData.birthDate)"
            class="help-message"
          >
            {{ getError('birthDate') }}
          </p>
        </div>
        <BaseSelect
          :key="'bselect' + hospitalList.length + '_hid_' + personalData.hospitalId"
          v-model="personalData.hospitalId"
          :error="getError('hospitalId')"
          :value="personalData.hospitalId"
          label="Hospital:"
          name="hospital"
          :options="hospitalList"
          :grouped-options="true"
          :disabled="readOnly"
          @update:value="(data) => (personalData.hospitalId = data)"
        />
      </div>
    </div>
    <div class="section tutorInfo">
      <div class="details">
        <p class="title">Madre o tutora</p>
        <BaseInput
          v-model="personalData.motherNames"
          label="Nombre:"
          name="motherNames"
          :disabled="readOnly"
          maxlength="100"
        />
        <BaseInput
          v-model="personalData.motherPhone"
          label="Teléfono:"
          name="motherPhone"
          :disabled="readOnly"
          maxlength="20"
        />
        <BaseInput
          v-model="personalData.motherEmail"
          label="Email:"
          name="motherEmail"
          type="email"
          :disabled="readOnly"
          :error="getError('motherEmail')"
          maxlength="100"
        />
      </div>
      <div class="details">
        <p class="title">Padre o tutor</p>
        <BaseInput
          v-model="personalData.fatherNames"
          label="Nombre:"
          name="fatherNames"
          :disabled="readOnly"
          maxlength="100"
        />
        <BaseInput
          v-model="personalData.fatherPhones"
          label="Teléfono:"
          name="fatherPhones"
          :disabled="readOnly"
          maxlength="20"
        />
        <BaseInput
          v-model="personalData.fatherEmail"
          label="Email:"
          name="fatherEmail"
          type="email"
          :error="getError('fatherEmail')"
          :disabled="readOnly"
          maxlength="100"
        />
      </div>
    </div>
    <div
      v-if="!readOnly"
      class="saveSection"
    >
      <SimpleButton @click="validateAndSave">Guardar</SimpleButton>
    </div>
    <EditInfo
      v-if="personalData.creationUser"
      :created-at="personalData.creationTime"
      :created-by="createUserFullName"
      :updated-at="personalData.updateTime"
      :updated-by="updateUserFullName"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SimpleSwitch from '@/components/professionals/SimpleSwitch.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import PatientResume from '@/components/professionals/PatientResume.vue'
import EditInfo from '@/components/professionals/EditInfo.vue'
import { validateAllForm, validDate, validEmail } from '@/composables/validator'
import { useProfessionalStore } from '@/stores/professionalStore'
import { useAuthStore } from '@/stores/authStore'
import BaseSelect from '@/components/base/BaseSelect.vue'
import { useToast } from 'vue-toastification'
const toast = useToast()
const store = useProfessionalStore()
const authStore = useAuthStore()

const props = defineProps({
  readOnly: { type: Boolean, default: false },
})

const errorsData = ref({
  firstName: '',
  lastName: '',
  email: '',
  birthDate: '',
  hospitalId: '',
})

const personalData = computed({
  get() {
    return store.patientData.personalData
  },
  set(value) {
    store.setPatientData('personalData', value)
  },
})

const gender = computed({
  get() {
    return personalData.value.sex === 'male'
  },
  set(value) {
    personalData.value.sex = value ? 'male' : 'female'
  },
})

const isActive = computed({
  get() {
    return personalData.value.isActive === 1
  },
  set(value) {
    personalData.value.isActive = value ? 1 : 0
  },
})

const hospitalList = computed(() => {
  if (!props.readOnly && !authStore.isAdmin) {
    return store.hospitalSelectOptions
      .map((province) => {
        const newHospitalList = province[1].filter(
          (hospital) => `${hospital.key}` === `${authStore.userData.hospitalId}`
        )
        return newHospitalList.length ? [province[0], newHospitalList] : []
      })
      .filter((province) => province.length)
  }
  return store.hospitalSelectOptions
})

const createUserFullName = computed(() => {
  const { creationUser } = personalData.value
  return `${creationUser?.firstName} ${creationUser?.lastName}`
})

const updateUserFullName = computed(() => {
  const { updateUser } = personalData.value
  return `${updateUser?.firstName} ${updateUser?.lastName}`
})

const getError = (key) => {
  const data = personalData.value
  const { birthDate } = data

  if (errorsData.value[key]?.length && !data[key]?.length) return errorsData.value[key] || ''
  if (!personalData.value?.id) return ''

  return {
    firstName: () => (data.firstName.length ? '' : 'El nombre es obligatorio'),
    lastName: () => (data.lastName.length ? '' : 'El apellido es obligatorio'),
    email: () => {
      if (!data.email.length) return 'El email es obligatorio'
      if (!validEmail(data.email)) return 'Formato de email no valido'
      return ''
    },
    birthDate: () => {
      if (!birthDate || (typeof birthDate === 'object' && !birthDate.getFullYear()) || !birthDate.length)
        return 'La fecha de nacimiento es obligatoria'
      if (!validDate(data.birthDate)) return 'Formato de fecha no valido'
      return ''
    },
    hospitalId: () => (data.hospitalId ? '' : 'El hospital es obligatorio'),
    motherEmail: () => (data.motherEmail?.length && !validEmail(data.motherEmail) ? 'Formato de email no valido' : ''),
    fatherEmail: () => (data.fatherEmail?.length && !validEmail(data.fatherEmail) ? 'Formato de email no valido' : ''),
  }[key]()
}

const validateAndSave = () => {
  errorsData.value = {
    firstName: '',
    lastName: '',
    email: '',
    birthDate: '',
    hospitalId: '',
  }

  const messages = validateAllForm(personalData.value, {
    firstName: {
      required: { value: true, message: 'El nombre es obligatorio' },
    },
    lastName: {
      required: { value: true, message: 'El apellido es obligatorio' },
    },
    email: {
      type: { value: 'email', message: 'Formato de email no valido' },
      required: { value: true, message: 'El email es obligatorio' },
    },
    birthDate: {
      type: { value: 'date', message: 'Formato de fecha no valida' },
      required: { value: true, message: 'La fecha de nacimiento es obligatoria' },
    },
    hospitalId: {
      required: { value: true, message: 'El hospital es obligatorio' },
    },
  })

  if (messages.length) {
    messages.forEach(([key, message]) => {
      errorsData.value[key] = message
    })
    toast.error('Hay errores en el formulario, revise nuevamente')
  } else store.savePatientPersonalData()
}

const getMinDate = () => {
  const dateObj = new Date(new Date().setFullYear(new Date().getFullYear() - 110))
  return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(
    dateObj.getDate()
  ).padStart(2, '0')}`
}

const sendConfirmationEmail = () => {
  store.resendConfirmationEmail(personalData.value.id)
}

onMounted(async () => {
  store.loadHospitalsData()
})
</script>

<style lang="scss" scoped>
.FormTab1 {
  .details {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .section {
    display: grid;
  }

  .personalInfo {
    grid-template-columns: 7rem 1fr 1fr;
    gap: 2rem 3rem;
  }

  .tutorInfo {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    margin-top: 2rem;
    padding: 2rem 3rem;
    background-color: $color-neutral-lighter;

    .title {
      font-size: 1.4rem;
      margin: 0.5rem 0;
    }
  }

  .saveSection {
    @include saveSection;
    margin-top: 3rem;
  }

  h2 {
    margin: 4rem 0 2rem;
  }

  .notFound {
    display: block;
    text-align: center;
  }

  .dateInput {
    @include dateInput;
  }
}
</style>
