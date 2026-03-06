import { defineStore } from 'pinia'
import { loadData, updateData } from '@/composables/apiUtils'
import { ref } from 'vue'

export const useAdvicesStore = defineStore('advicesStore', () => {
  // States
  const generalAdvices = ref({})
  const patientAdvices = ref({})

  const loadGeneralAdvices = async () => {
    generalAdvices.value = await loadData('/advices', 'advice', {})
  }
  const savePatientAdvices = async (patientId, data) => {
    return await updateData(`/professional/users/patient-advices/${patientId}`, data, true)
  }
  const saveGeneralAdvices = async (data) => {
    return await updateData('/professional/advices', data, true)
  }

  return {
    generalAdvices,
    patientAdvices,
    loadGeneralAdvices,
    savePatientAdvices,
    saveGeneralAdvices,
  }
})
