import { type Ref, ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import type { ProfessionalExtraData } from '@/types/professionalTypes'
// import { useExerciseStore } from '@/stores/professional/exercisesStore'
import { useHospitalStore } from '@/stores/professional/hospitalsStore'
import { usePatientStore } from '@/stores/professional/patientStore'
import { deleteData, loadData } from '@/composables/apiUtils'
import { goToRoute } from '@/composables/utils'
import { useProgramStore } from '@/stores/professional/programsStore'
import { apiService } from '@/services/api'
import { useAdvicesStore } from '@/stores/professional/advicesStore'

const toast = useToast()

export const useProfessionalStore = defineStore('profesionalStore', () => {
  const patientStore = usePatientStore()
  // const exerciseStore = useExerciseStore()
  const programStore = useProgramStore()
  const hospitalStore = useHospitalStore()
  const advicesStore = useAdvicesStore()
  // States
  const extraData: Ref<ProfessionalExtraData> = ref({ currentPage: '', isMenuOpen: false })
  const professionalSelected = ref({})
  const professionalListData = ref([])
  // Getters
  const sharedData = computed(() => extraData.value)
  // Actions
  const loadProfessionalsData = async () => {
    professionalListData.value = await loadData(`/professional/users/professional`, 'professionals', [])
  }
  const loadProfessionalDetails = async (id = 0) => {
    return !id ? {} : await loadData(`/professional/users/professional/${id}`, 'professional', {})
  }
  const createProfessionals = async (data) => {
    try {
      const [error, result] = await apiService.post('/professional/users/professional', data)
      if (error) throw error
      professionalListData.value.push(result.professional)
      toast.clear()
      toast.success('Profesional creado/a con éxito. ¡Se le ha enviado un email!')
      goToRoute('professional_list')
    } catch (error) {
      toast.clear()
      toast.error(error)
    }
  }
  const updateProfessionals = async (id = 0, data = {}) => {
    try {
      const [error, result] = await apiService.put(`/professional/users/professional/${id}`, data)
      if (error) throw error
      const index = professionalListData.value.findIndex((professional) => professional.id === id)
      professionalListData.value[index] = result.professional
      toast.clear()
      toast.success('Profesional actualizado con éxito')
      goToRoute('professional_list')
    } catch (error) {
      toast.clear()
      toast.error(error)
    }
  }
  const deleteProfessionals = async (id = 0) => {
    return !id ? false : await deleteData(`/professional/users/professional${id}`)
  }
  const setProfessionalsSelected = (data: object = {}) => {
    professionalSelected.value = data
  }
  const setSharedData = (key: string, value: any) => {
    extraData.value = { ...extraData.value, [key]: value }
  }

  return {
    // Actions
    setSharedData,
    loadProfessionalsData,
    loadProfessionalDetails,
    createProfessionals,
    updateProfessionals,
    deleteProfessionals,
    setProfessionalsSelected,
    // Stores
    // ...exerciseStore,
    ...hospitalStore,
    ...patientStore,
    ...programStore,
    ...advicesStore,
    // Getters
    sharedData,
    professionalData: computed(() => professionalListData.value),
    professionalSelected: computed(() => professionalSelected.value),
    patientData: computed(() => patientStore.patientFormData),
    patientsData: computed(() => patientStore.patientsListData),
    patientProgressData: computed(() => patientStore.patientProgressData),
    patientSessionData: computed(() => patientStore.patientSessionData),
    generalAdvicesData: computed(() => advicesStore.generalAdvices),
    patientAdvicesData: computed(() => advicesStore.patientAdvices),
    // exercisesData: computed(() => exerciseStore.exercisesListData),
    // publicExercisesData: computed(() => exerciseStore.publicExercisesListData),
    // exerciseSelected: computed(() => exerciseStore.exerciseSelected),
    programsData: computed(() => programStore.programsListData),
    publicProgramsData: computed(() => programStore.publicProgramsListData),
    programSelected: computed(() => programStore.programSelected),
    hospitalsData: computed(() => hospitalStore.hospitalsListData),
    hospitalSelectOptions: computed(() => {
      const groupData = {}
      hospitalStore.hospitalsListData
        .sort((a, b) => {
          const [provinceA, provinceB] = [`${a.province}_${a.name}`, `${b.province}_${b.name}`]
          if (provinceA > provinceB) return 1
          if (provinceA < provinceB) return -1
          return 0
        })
        .forEach((hospital) => {
          groupData[hospital.province] = [
            ...(groupData[hospital.province] || []),
            { key: `${hospital.id}`, value: hospital.name },
          ]
        })
      return Object.entries(groupData)
    }),
    hospitalSelected: computed(() => hospitalStore.hospitalSelected),
  }
})
