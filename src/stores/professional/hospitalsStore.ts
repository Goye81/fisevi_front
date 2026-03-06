import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

import { loadData } from '@/composables/apiUtils'
import { goToRoute } from '@/composables/utils'
import { apiService } from '@/services/api'

const toast = useToast()

export const useHospitalStore = defineStore('hospitalstore', () => {
  // States
  const hospitalSelected = ref({})
  const hospitalsListData = ref([])
  // Actions
  const loadHospitalsData = async () => {
    hospitalsListData.value = await loadData(`/professional/hospitals`, 'hospitals', [])
  }
  const loadHospitalDetails = async (id = 0) => {
    return !id ? {} : await loadData(`/professional/hospitals/${id}`, 'hospital', {})
  }
  const createHospital = async (data) => {
    try {
      const [error, result] = await apiService.post('/professional/hospitals', data)
      if (error) throw error

      hospitalsListData.value.push(result.hospital)

      toast.clear()
      toast.success('Hospital creado con éxito')
      goToRoute('professional_hospital')
    } catch (error) {
      toast.error(error)
    }
  }
  const updateHospital = async (id = 0, data = {}) => {
    try {
      const [error, result] = await apiService.put(`/professional/hospitals/${id}`, data)
      if (error) throw error

      const index = hospitalsListData.value.findIndex((hospital) => hospital.id === id)
      hospitalsListData.value[index] = result.hospital

      toast.clear()
      toast.success('Hospital actualizado con éxito')
      goToRoute('professional_hospital')
    } catch (error) {
      toast.error(error)
    }
  }
  const deleteHospital = async (id = 0) => {
    try {
      const [error] = await apiService.delete(`/professional/hospitals/${id}`)
      if (error) throw error

      const index = hospitalsListData.value.findIndex((hospital) => hospital.id === id)
      hospitalsListData.value.splice(index, 1)

      toast.clear()
      toast.success('Hospital eliminado con éxito')
      goToRoute('professional_hospital')
    } catch (error) {
      toast.error(error)
    }
  }
  const setHospitalSelected = (data: object = {}) => {
    hospitalSelected.value = data
  }
  // --------------------------------------------------------------
  return {
    // Data
    hospitalsListData,
    hospitalSelected,
    // Actions
    loadHospitalsData,
    loadHospitalDetails,
    createHospital,
    updateHospital,
    deleteHospital,
    setHospitalSelected,
  }
})
