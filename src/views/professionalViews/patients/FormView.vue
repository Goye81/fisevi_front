<template>
  <div class="patientForm">
    <ReturnText @click="goToRoute('professional_patients')" />
    <div
      v-if="readOnly"
      class="levelAlert"
    >
      <p class="levelAlertContent">
        <img
          class="info"
          src="@/assets/images/icons/info.svg"
          alt="info"
        />
        <span>
          Sólo puedes consultar este paciente porque no pertenece a tu hospital. Si vas a trabajar con él, primero debes
          moverlo a tu hospital.
          <br /><br /><b>Cuidado:</b> una vez esté en tu hospital, tú ya no podrás moverlo a un hospital diferente (eso
          lo podrá hacer un/a administrador/a o un/a profesional de otro hospital).</span
        >
      </p>
      <SimpleButton
        type="warning"
        @click="updatePatientHospital"
        >Mover este paciente a mi hospital ({{ userHospital }})</SimpleButton
      >
    </div>
    <TabsPanel
      :tabs="tabs"
      @current-tab="setActiveTab"
    />
    <div class="tabs-content">
      <FormTab1
        v-show="!activeTab.value"
        class="FormTab"
        :read-only="readOnly"
      />
      <FormTab2
        v-show="activeTab.value === 1"
        class="FormTab"
        :read-only="readOnly"
      />
      <FormTab3
        v-show="activeTab.value === 2"
        class="FormTab"
        :read-only="readOnly"
      />
      <FormTab4
        v-show="activeTab.value === 3"
        class="FormTab"
        :read-only="readOnly"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import TabsPanel from '@/components/professionals/TabsPanel.vue'
import { computed, onMounted, ref } from 'vue'
import { getRouteParams, goToRoute } from '@/composables/utils'
import ReturnText from '@/components/professionals/ReturnText.vue'
import FormTab1 from '@/views/professionalViews/patients/form/FormTab1.vue'
import FormTab2 from '@/views/professionalViews/patients/form/FormTab2.vue'
import FormTab3 from '@/views/professionalViews/patients/form/FormTab3.vue'
import FormTab4 from '@/views/professionalViews/patients/form/FormTab4.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import { useAuthStore } from '@/stores/authStore'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { useToast } from 'vue-toastification'

const { initPatientsData, setPatientHospital } = useProfessionalStore()
const store = useProfessionalStore()
const authStore = useAuthStore()
const params = getRouteParams()
const toast = useToast()
const tabs = ref(['Datos personales'])
const activeTab = ref(0)
const readOnly = ref(false)
const setActiveTab = (value: number) => (activeTab.value = value)

const userHospital = computed(() => {
  return (store.hospitalsData || []).find((hospital) => hospital.id === authStore.userData.hospitalId)?.name
})

const personalData = computed({
  get() {
    return store.patientData.personalData
  },
  set(value) {
    store.setPatientData('personalData', value)
  },
})

const updatePatientHospital = async () => {
  if (readOnly.value) {
    const response = await setPatientHospital(params.id)
    toast.clear()
    if (response?.user?.hospitalId?.id) {
      personalData.value.hospitalId = `${authStore.userData.hospitalId}`
      readOnly.value = false
      toast.success('Hospital actualizado correctamente')
    } else toast.error('Ha ocurrido un error')
  }
}

onMounted(async () => {
  await initPatientsData(params.id)
  if (params.id > 0) {
    readOnly.value =
      !authStore.isAdmin && `${store.patientData.personalData.hospitalId}` !== `${authStore.userData.hospitalId}`
    tabs.value = ['Datos personales', 'Consejos', 'Somatometrías', 'Programas']
  } else readOnly.value = false
})
</script>

<style lang="scss" scoped>
.patientForm {
  .levelAlert {
    @include alertBanner;

    .levelAlertContent {
      max-width: 650px;
    }

    .underline {
      grid-column-start: 1;
      grid-column-end: 3;
      text-align: center;
      text-decoration: underline;
      cursor: pointer;
    }
  }
  .tabs-content {
    background-color: $color-neutral-lightest;
    width: 100%;
    min-height: calc(100% - 4rem);

    .FormTab,
    .editInfo {
      width: clamp(340px, 100%, 1400px);
      padding: 2rem 1rem;
      margin: auto;
    }
  }
}
</style>
