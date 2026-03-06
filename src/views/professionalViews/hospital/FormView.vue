<template>
  <div class="hospitalForm">
    <ReturnText @click="goToRoute('professional_hospital')" />
    <div class="contentData">
      <div class="form">
        <div>
          <BaseInput
            v-model="hospitalData.name"
            :value="hospitalData.name"
            label="Nombre:"
            name="name"
            maxlength="50"
          />
          <p
            v-if="errors.name"
            class="help-message"
          >
            {{ errors.name }}
          </p>
        </div>
        <div>
          <BaseInput
            v-model="hospitalData.province"
            :value="hospitalData.province"
            label="Provincia:"
            name="province"
            maxlength="30"
          />
          <p
            v-if="errors.province"
            class="help-message"
          >
            {{ errors.province }}
          </p>
        </div>
      </div>
      <div class="saveSection">
        <SimpleButton @click="saveData">Guardar</SimpleButton>
      </div>
      <EditInfo
        v-show="params.id && hospitalData.creationTime"
        :created-at="hospitalData.creationTime"
        :created-by="creationUser"
        :updated-at="hospitalData.updateTime"
        :updated-by="updateUser"
      />
      <div
        v-show="params.id"
        class="removeSection"
      >
        <SimpleButton
          type="danger"
          @click="deleteHospital"
          >Eliminar este hospital</SimpleButton
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ReturnText from '@/components/professionals/ReturnText.vue'
import { getRouteParams, goToRoute } from '@/composables/utils'
import BaseInput from '@/components/base/BaseInput.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import EditInfo from '@/components/professionals/EditInfo.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import { onMounted, type Ref, ref, computed, watch } from 'vue'
import type { HospitalData } from '@/types/professionalTypes'
const store = useProfessionalStore()
const params = getRouteParams()

const hospitalData: Ref<HospitalData> = ref({
  name: '',
  province: '',
})

const errors = ref({})

watch(hospitalData, (value) => clearErrorsFixed(value), { deep: true })

const updateUser = computed(() => {
  if (!hospitalData.value.updateUser) return
  return `${hospitalData.value.updateUser.firstName} ${hospitalData.value.updateUser.lastName}`
})

const creationUser = computed(() => {
  if (!hospitalData.value.creationUser) return
  return `${hospitalData.value.creationUser.firstName} ${hospitalData.value.creationUser.lastName}`
})

const saveData = () => {
  if (!validateForm()) return
  params.id
    ? store.updateHospital(params.id, {
        name: hospitalData.value.name,
        province: hospitalData.value.province,
      })
    : store.createHospital(hospitalData.value)
}

const deleteHospital = () => {
  store.deleteHospital(params.id)
}

onMounted(async () => {
  hospitalData.value = store.hospitalSelected.id ? store.hospitalSelected : await store.loadHospitalDetails(params.id)
})

const validateForm = () => {
  if (!hospitalData.value.name) {
    errors.value.name = 'El nombre es obligatorio'
  }

  if (!hospitalData.value.province) {
    errors.value.province = 'La provincia es obligatoria'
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
.hospitalForm {
  .contentData {
    background-color: $color-neutral-lightest;
    min-height: calc(100% - 4rem);
    padding: 2rem 0;
  }
  .form,
  .saveSection,
  .EditInfo,
  .removeSection {
    width: clamp(340px, 100%, 1400px);
    padding: 1rem;
    margin: auto;
  }
  .form,
  .saveSection {
    display: flex;
    gap: 2rem;

    .BaseInput {
      width: 340px;
    }
  }
  .saveSection {
    justify-content: flex-end;
  }
  .help-message {
    @include helpMessage;
  }
}
</style>
