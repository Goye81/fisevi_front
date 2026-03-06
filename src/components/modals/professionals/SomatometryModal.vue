<template>
  <div class="SomatometryModal">
    <BaseModal
      :key="'modalData_' + innerValue"
      v-model="innerValue"
      title="Añadir somatometría"
      size="sm"
      padding="2rem"
    >
      <div class="modalForm">
        <div class="dateInput">
          <label>Fecha de medición:</label>
          <VueDatePicker
            v-model="somatometryData.date"
            uid="measuremenDate"
            type="date"
            :max-date="new Date()"
            :enable-time-picker="false"
            :auto-apply="true"
            locale="es-Es"
            week-start="1"
            format="yyyy-MM-dd"
          />
          <p
            v-show="getError('date')?.length"
            class="help-message"
          >
            {{ getError('date') }}
          </p>
        </div>
        <div class="userInfo"><span>Edad:</span> {{ age }} años</div>
        <div class="userInfo"><span>Sexo:</span> {{ getGenderText(personalData.sex) }}</div>
        <BaseSelect
          :key="'bselect' + somatometryData.tanner + '_hid_' + innerValue"
          v-model="somatometryData.tanner"
          :value="somatometryData.tanner"
          label="Tanner:"
          name="tanner"
          :options="tannerOptions"
          @update:value="(data) => (somatometryData.tanner = data)"
        />
        <BaseInput
          v-model="somatometryData.height"
          :error="getError('height')"
          label="Estatura:"
          name="height"
          type="number"
          maxlength="6"
          min="1"
          max="999999"
          step="1"
        >
          <template #after><span class="afterDesc">cm</span></template>
        </BaseInput>
        <BaseInput
          v-model="somatometryData.weight"
          :error="getError('weight')"
          label="Peso:"
          name="weight"
          type="number"
          maxlength="6"
          min="1"
          max="999999"
          step="0.1"
        >
          <template #after><span class="afterDesc">kg</span></template>
        </BaseInput>
        <div
          v-show="IMC !== '--'"
          class="userInfo"
        >
          <span>IMC:</span><span>{{ IMC }} kg/m<sup>2</sup></span>
        </div>
        <BaseInput
          v-model="somatometryData.body_fat"
          :error="getError('body_fat')"
          label="Grasa corporal:"
          name="body_fat"
          type="number"
          maxlength="4"
          min="1"
          max="9999"
          step="1"
        >
          <template #after><span class="afterDesc">%</span></template>
        </BaseInput>
        <BaseInput
          v-model="somatometryData.vo2Max"
          :error="getError('vo2Max')"
          label="Consumo de O<sub>2</sub> pico:"
          name="body_fat"
          type="number"
          maxlength="4"
          min="1"
          max="9999"
          step="0.1"
        >
          <template #after><span class="afterDesc">mL/kg/min</span></template>
        </BaseInput>
        <SimpleButton @click="handlingSave">Guardar</SimpleButton>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import BaseModal from '@/components/base/BaseModal.vue'
import { computed, type Ref, ref, watch } from 'vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { getIMC, getGenderText, getCurrentAge, getRouteParams, dateFormatAlt, dateFormat } from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
import type { SomatometryData } from '@/types/professionalTypes'
import type { Option } from '@/types'
import { validateAllForm } from '@/composables/validator'
import { useToast } from 'vue-toastification'
const toast = useToast()
const store = useProfessionalStore()
const { createSomatometry, loadSomatometries, setPatientData } = useProfessionalStore()
const params = getRouteParams()
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  modelValue: { type: Boolean, default: true },
})

const errorsData = ref({
  height: '',
  weight: '',
  body_fat: '',
  vo2Max: '',
  date: '',
})

const somatometryData: Ref<SomatometryData> = ref({})

const tannerOptions: Ref<Option[]> = ref([
  { key: '1', value: '1' },
  { key: '2', value: '2' },
  { key: '3', value: '3' },
  { key: '4', value: '4' },
  { key: '5', value: '5' },
])

const personalData = computed(() => store.patientData.personalData)
const age = computed(() => getCurrentAge(dateFormat(personalData.value.birthDate)))

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

watch(innerValue, () => {
  errorsData.value = {
    height: '',
    weight: '',
    body_fat: '',
    vo2Max: '',
    date: '',
  }

  somatometryData.value = {
    date: new Date(),
    age: undefined,
    tanner: undefined,
    height: undefined,
    weight: undefined,
    body_fat: undefined,
    vo2Max: undefined,
  }
})

const IMC = computed(() => getIMC(somatometryData.value))
const getError = (key) => {
  const data = somatometryData.value
  if (errorsData.value[key]?.length && !data[key]?.length) return errorsData.value[key] || ''
}

const handlingSave = async () => {
  errorsData.value = {
    height: '',
    weight: '',
    body_fat: '',
    vo2Max: '',
    date: '',
  }

  const messages = validateAllForm(somatometryData.value, {
    date: {
      required: { value: true, message: 'La fecha de medición es obligatoria' },
    },
    height: {
      required: { value: true, message: 'La estatura es obligatoria' },
    },
    weight: {
      required: { value: true, message: 'El peso es obligatorio' },
    },
    body_fat: {
      required: { value: true, message: 'La grasa corporal es obligatoria' },
    },
    vo2Max: {
      required: { value: true, message: 'El consumo es obligatorio' },
    },
  })

  if (messages.length) {
    messages.forEach(([key, message]) => {
      errorsData.value[key] = message
    })
    toast.error('Hay errores en el formulario, revise nuevamente')
  } else {
    somatometryData.value.age = age.value
    const response = await createSomatometry(params.id, {
      ...somatometryData.value,
      date: dateFormatAlt(somatometryData.value.date),
    })
    if (response.somatometry?.id) {
      setPatientData('somatometries', await loadSomatometries(params.id))
      innerValue.value = false
      toast.clear()
      toast.success('Somatometria añadida con éxito')
    }
  }
}
</script>

<style lang="scss" scoped>
.SomatometryModal {
  .afterDesc {
    padding: 0 0.5rem;
    width: 7rem;
    text-align: center;
  }

  .modalForm {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .SimpleButton {
    margin-top: 2rem;
    align-self: center;
  }
  .dateInput {
    @include dateInput;
  }

  .userInfo {
    display: flex;
    justify-content: space-between;
    user-select: none;
  }
}
</style>
