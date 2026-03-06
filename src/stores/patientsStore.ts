import { computed, ref, type Ref } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import { apiService } from '@/services/api'
import type { IGroup, IUser, Section } from '@/types'
import { loadData } from '@/composables/apiUtils'

const toast = useToast()

export const usePatientsStore = defineStore('patientsStore', () => {
  // States
  const sections: Ref<Section[]> = ref([])
  const users: Ref<IUser[]> = ref([])
  const groups: Ref<IGroup[]> = ref([])
  const extraData: Ref<object> = ref({ isMenuProfileOpen: false })

  // Getters
  const sharedData = computed(() => extraData.value)
  const userData = computed(() => users.value)
  const groupsData = computed(() => groups.value)
  const sectionsData = computed(() => sections.value)

  // Actions
  const fetchSections = async () => {
    try {
      sections.value = []
      const endpoint = '/sections'
      const [error, data] = await apiService.get(endpoint)
      if (error) throw new Error(error)

      sections.value = data.sections || []
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
    }
  }

  const fetchUsers = async () => {
    try {
      users.value = []
      const endpoint = '/users'
      const [error, data] = await apiService.get(endpoint)
      if (error) throw new Error(error)

      users.value = data.users || []
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
    }
  }

  const fetchGroups = async () => {
    try {
      groups.value = []
      const endpoint = '/groups'
      const [error, data] = await apiService.get(endpoint)
      if (error) throw new Error(error)

      groups.value = data.groups || []
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
    }
  }

  const setSharedData = (key: string, value: any) => {
    extraData.value = { ...extraData.value, [key]: value }
  }

  const loadSessionStats = async (patientId: number, params: object) => {
    const endpointParams = apiService.formatParamsToGetMethod(params)
    return await loadData(`/users/patient-session/${patientId}${endpointParams}`, 'sessions', [])
  }
  // --------------------------------------------------------------
  return {
    // Getters
    userData,
    groupsData,
    sectionsData,
    sharedData,
    // Actions
    fetchUsers,
    fetchGroups,
    fetchSections,
    setSharedData,
    loadSessionStats,
  }
})
