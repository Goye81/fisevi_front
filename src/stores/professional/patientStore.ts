import { type Ref, ref } from 'vue'
import { defineStore } from 'pinia'
import { loadData, createData, updateData, deleteData } from '@/composables/apiUtils'
import type { ProfessionalPatientData } from '@/types/professionalTypes'
import { capitalizeText, cleanString, dateFormat, goToRoute } from '@/composables/utils'
import { apiService } from '@/services/api'
import { useToast } from 'vue-toastification'

const toast = useToast()

export const usePatientStore = defineStore('patientStore', () => {
  // States
  const generalAdvices = ref({})
  const advicesQuizGame = ref([])
  const patientsListData = ref({
    patients: [],
    totalCount: 0,
  })
  const patientFormData: Ref<ProfessionalPatientData> = ref({
    personalData: {
      isActive: 0,
      firstName: '',
      lastName: '',
      sex: 'male',
      userId: '',
      email: '',
      birthDate: new Date(),
      hospitalId: 0,
      avatarId: 1,
      motherNames: '',
      motherPhone: '',
      motherEmail: '',
      fatherNames: '',
      fatherPhones: '',
      fatherEmail: '',
      generalActivity: 1,
      generalactivity: 1,
      activityFile: undefined,
      activityFileName: '',
      activityLink: '',
      activityLinkName: '',
      nutritionFile: undefined,
      nutritionFileName: '',
      nutritionLink: '',
      nutritionLinkName: '',
    },
    somatometries: [],
    programs: [],
  })

  const patientProgressData = ref([])
  const patientSessionData = ref({ sessions: [], totalDuration: '' })

  // Actions
  const loadPatientsData = async (params = { page: 1, filter: '', orderBy: '', orderType: '', programId: 0 }) => {
    const endpointParams = apiService.formatParamsToGetMethod({
      mine: true,
      page: params?.page ?? 1,
      limit: 10,
      programId: params?.programId,
      filter: params?.filter,
      orderBy: params?.orderBy,
      orderType: params?.orderType,
    })
    const data = await loadData(`/professional/users/patient${endpointParams}`, '', {})
    patientsListData.value = {
      patients: data.patients.map((user) => ({
        id: user.id,
        name: cleanString([user.lastName, user.firstName].filter((name) => name?.length).join(', ')),
        countPrograms: user.countPrograms,
        hospitalName: user.hospitalName,
        programOnProgress: user.programOnProgress > 0,
        level: user.currentLevel + user.totalLevels > 0 ? `${user.currentLevel || 0}/${user.totalLevels || 0}` : '',
      })),
      totalCount: data.totalCount,
    }
  }
  const loadPatientDetails = async (id = 0) => {
    return !id ? {} : await loadData(`/professional/users/patient/${id}`, 'patient', {})
  }
  const loadSomatometries = async (id = 0) => {
    patientFormData.value.somatometries = []
    const somatometries = await loadData(`/professional/users/${id}/somatometry`, 'somatometries', [])
    return somatometries.reverse()
  }
  const loadPatientProgress = async (id: number) => {
    try {
      const [error, result] = await apiService.get(`/professional/users/patient-program/${id}/progress`)
      patientProgressData.value = result
      if (error) throw error
    } catch (error) {
      toast.clear()
      toast.error(error)
    }
  }

  const resendConfirmationEmail = async (id: number) => {
    try {
      const [error] = await apiService.post(`/professional/users/patient/${id}/resend-confirmation-email`)
      if (error) throw error
      toast.clear()
      toast.success('Email de bienvenida enviado con éxito')
    } catch (error) {
      toast.clear()
      toast.error(error)
    }
  }

  const loadPatientSessions = async (patientId: number, patientProgramId: number) => {
    try {
      const [error, result] = await apiService.get(
        `/professional/users/${patientId}/patient-program/${patientProgramId}/challenges`
      )
      if (error) throw error
      patientSessionData.value = result
    } catch (error) {
      toast.clear()
      toast.error(error)
    }
  }

  const loadPatientSessionStats = async (patientId: number, params: object) => {
    const endpointParams = apiService.formatParamsToGetMethod(params)
    return await loadData(`/users/patient-session/${patientId}${endpointParams}`, 'sessions', [])
  }

  const createSomatometry = async (id, data) => {
    return await createData(`/professional/users/${id}/somatometry`, data)
  }
  const loadPatientPrograms = async (id = 0) => {
    patientFormData.value.programs = []
    return await loadData(`/professional/users/${id}/assigned-programs`, 'programs', [])
  }
  const assignPatientProgram = async (id, programId, data) => {
    return await createData(`/professional/users/${id}/assign-program/${programId}`, data)
  }
  const deleteAssignedPatientProgram = async (id = 0) => {
    return !id ? false : await deleteData(`/professional/users/patient-program/${id}`)
  }
  const createPatient = async (data, parse = false) => {
    return await createData('/professional/users/patient', data, parse)
  }
  const updatePatient = async (id = 0, data = {}, parse = false) => {
    return !id ? {} : await updateData(`/professional/users/patient/${id}`, data, parse)
  }
  const updatePatientHospital = async (id = 0) => {
    return !id ? {} : await updateData(`/professional/users/update-patient-hospital/${id}`, {})
  }
  const deletePatient = async (id = 0) => {
    return !id ? false : await deleteData(`/professional/users/patient/${id}`)
  }
  const setPatientHospital = async (id = 0) => {
    return !id ? {} : await updateData(`/professional/users/update-patient-hospital/${id}`, {})
  }
  const setPatientData = (key: string, value: any) => {
    patientFormData.value = { ...patientFormData.value, [key]: value }
  }
  const savePatientPersonalData = async () => {
    const { personalData } = patientFormData.value
    const payload = {
      isActive: personalData.isActive,
      firstName: personalData.firstName,
      lastName: personalData.lastName,
      sex: personalData.sex,
      userId: personalData.userId,
      email: personalData.email,
      birthDate: dateFormat(personalData.birthDate),
      hospitalId: personalData.hospitalId,
      motherNames: personalData.motherNames || '',
      motherPhone: personalData.motherPhone || '',
      motherEmail: personalData.motherEmail || '',
      fatherNames: personalData.fatherNames || '',
      fatherPhones: personalData.fatherPhones || '',
      fatherEmail: personalData.fatherEmail || '',
    }

    if (personalData.id) {
      const data = await updatePatient(personalData.id, payload)
      if (data?.patient?.id) {
        toast.clear()
        toast.success('Datos del paciente actualizado con éxito')
      }
    } else {
      const response = await createPatient(payload)
      if (response?.user) {
        toast.clear()
        toast.success('Paciente creado/a con éxito. ¡Se le ha enviado un email!')
        goToRoute('professional_patients_form', { id: response.user.id })
      }
    }
  }
  const initPatientsData = async (id: number = 0) => {
    patientFormData.value = {
      personalData: {
        isActive: 1,
        firstName: '',
        lastName: '',
        sex: 'male',
        userId: '',
        email: '',
        birthDate: '',
        hospitalId: 0,
        avatarId: 1,
        motherNames: '',
        motherPhone: '',
        motherEmail: '',
        fatherNames: '',
        fatherPhones: '',
        fatherEmail: '',
      },
      somatometries: [],
      programs: [],
    }

    if (id > 0) {
      const backData = await loadPatientDetails(id)
      patientFormData.value.personalData = {
        ...patientFormData.value.personalData,
        ...backData,
        userId: `${backData.userId || backData.userId || ''}`,
        hospitalId: `${backData.hospitalId?.id || 0}`,
        birthDate: dateFormat(backData.birthDate),
        avatarId: backData.avatarId || 1,
      }
      patientFormData.value.somatometries = await loadSomatometries(id)
      const programs = await loadPatientPrograms(id)
      patientFormData.value.programs = programs.filter((program) => program.status !== 4)
    }
  }
  const getPatientShortName = () => {
    const { personalData } = patientFormData.value
    const firstName = cleanString(personalData.firstName || '').split(' ')[0]
    const lastName = cleanString(personalData.lastName || '').split(' ')[0]
    return capitalizeText(`${firstName} ${lastName}`)
  }
  const getPatientFullName = () => {
    const { personalData } = patientFormData.value
    return `${cleanString(personalData.firstName || '')} ${cleanString(personalData.lastName || '')}`
  }
  const loadGeneralAdvices = async () => {
    generalAdvices.value = await loadData('/advices', 'advice', {})
  }
  const loadAdvicesQuiz = async () => {
    advicesQuizGame.value = await loadData('/advices/quiz', 'questions', [])
  }
  const checkQuizAdviceAnswer = async (id = 0) => {
    return await loadData(`/advices/quiz/${id}`, '', false)
  }
  // --------------------------------------------------------------
  return {
    // Data
    patientsListData,
    patientFormData,
    patientProgressData,
    patientSessionData,
    generalAdvices,
    advicesQuizGame,
    // Actions
    initPatientsData,
    savePatientPersonalData,
    loadPatientsData,
    loadSomatometries,
    loadPatientProgress,
    createSomatometry,
    loadPatientDetails,
    createPatient,
    updatePatient,
    deletePatient,
    setPatientData,
    assignPatientProgram,
    deleteAssignedPatientProgram,
    loadPatientPrograms,
    loadPatientSessions,
    getPatientShortName,
    getPatientFullName,
    setPatientHospital,
    updatePatientHospital,
    resendConfirmationEmail,
    loadGeneralAdvices,
    loadPatientSessionStats,
    loadAdvicesQuiz,
    checkQuizAdviceAnswer,
  }
})
