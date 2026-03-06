import { ref } from 'vue'
import { defineStore } from 'pinia'
import { loadData, createData, updateData, deleteData } from '@/composables/apiUtils'
import { apiService } from '@/services/api'
import {getServerFile, getUrlImage, goToRoute, loadImageFromServer, SORT_ASC} from '@/composables/utils'
import router from '@/router'
import { useToast } from 'vue-toastification'

const toast = useToast()

export const useProgramStore = defineStore('programStore', () => {
  // States
  const isError = ref(false)
  const programSelected = ref({})
  const publicProgramsListData = ref({})
  const programsListData = ref({})
  // Actions
  const loadProgramsData = async (params = { page: 1, filter: '', orderBy: '', orderType: '', isReady: false }) => {
    const endpointParams = apiService.formatParamsToGetMethod({
      mine: true,
      page: params?.page ?? 1,
      limit: 5,
      filter: params?.filter,
      orderBy: params?.orderBy || 'name',
      orderType: params?.orderType || SORT_ASC,
      isReady: params?.isReady,
    })
    const response = await loadData(`/professional/programs${endpointParams}`, '', {})
    programsListData.value.programs = await loadProgramsDetails(response.programs)
    programsListData.value.totalItems = response.totalItems
  }
  const loadPublicProgramsData = async (
    params = { page: 1, filter: '', orderBy: '', orderType: '', isReady: false }
  ) => {
    const endpointParams = apiService.formatParamsToGetMethod({
      page: params?.page ?? 1,
      limit: 5,
      filter: params?.filter,
      orderBy: params?.orderBy || 'name',
      orderType: params?.orderType || SORT_ASC,
      isReady: params?.isReady,
    })
    const response = await loadData(`/professional/programs${endpointParams}`, '', {})
    publicProgramsListData.value.programs = await loadProgramsDetails(response.programs)
    publicProgramsListData.value.totalItems = response.totalItems
  }
  const loadProgramDetails = async (id = 0) => {
    if (!id) return { program: {}, levels: [] }
    const program = await loadData(`/professional/programs/${id}`, 'program', {})
    program.thumbnailImage = await loadImageFromServer(program.thumbnailId)
    program.pdf = program.pdfFile?.id > 0 ? await getServerFile(program.pdfFile.id) : {}

    const levelsData = await loadData(`/professional/levels/by-program/${id}`, 'levels', [])
    const levels = await Promise.all(
      levelsData.map(async (level) => {
        const newLevel = { filePreview: {}, exercises: {}, ...level }
        if (level.fileId) newLevel.filePreview = await getServerFile(level.fileId)
        newLevel.exercises = await Promise.all(
          (level.exercises || []).map(async (exercise) => {
            const newExercise = { ...exercise }
            newExercise.thumbnail = await loadImageFromServer(exercise.thumbnailId)
            return newExercise
          })
        )
        return newLevel
      })
    )

    return {
      program,
      levels: levels.length ? levels : [],
    }
  }
  const loadSessionsData = async (id = 0) => {
    return await loadData(`/professional/programs/${id}/sessions`, 'sessions', [])
  }
  const createProgram = async (data, parse = false) => {
    return await createData('/professional/programs', data, parse)
  }
  const loadProgramsDetails = async (programs: any[]) => {
    const defaultThumbnail = getUrlImage('@/assets/images/backgrounds/program-default-img.jpeg')

    return await Promise.all(
      programs.map(async (program) => {
        const image = await loadImageFromServer(program.thumbnailId)
        const file = program.pdfFile?.id > 0 ? await getServerFile(program.pdfFile.id) : {}
        return {
          ...program,
          thumbnailImage: image || defaultThumbnail,
          pdf: file,
        }
      })
    )
  }
  const updateProgram = async (id = 0, data = {}, parse = false) => {
    return !id ? {} : await updateData(`/professional/programs/${id}`, data, parse)
  }
  const deleteProgram = async (id: number) => {
    try {
      const endpoint = `/professional/programs/${id}`
      const [error, data] = await apiService.delete(endpoint)
      if (error) {
        if (data === 400) {
          isError.value = true
          return
        }
        throw new Error(error)
      }

      toast.clear()
      toast.success('Programa eliminado con éxito')
    } catch (error) {
      toast.clear()
      toast.error(error.message)
    }
  }
  const setProgramSelected = (data: object = {}) => {
    programSelected.value = data
  }
  // -------------------------- LEVELS ----------------------------
  const addLevelToProgram = async (data = {}) => {
    return await createData('/professional/levels/', data)
  }
  const deleteLevel = async (id = 0) => {
    return !id ? false : await deleteData(`/professional/levels/${id}`)
  }
  const updateLevel = async (id = 0, data = { weeks: 2, minChallenges: 4 }) => {
    return !id ? false : await updateData(`/professional/levels/${id}`, data)
  }
  const assignExerciseToLevel = async (levelId = 0, exerciseId = 0) => {
    return await createData(`/professional/levels/${levelId}/assign/${exerciseId}`, {})
  }
  const removeExerciseToLevel = async (exerciseID = 0) => {
    return await deleteData(`/professional/levels/exercise/${exerciseID}`)
  }
  const sortLevelData = async (levelId = 0, data = {}) => {
    return await createData(`/professional/levels/${levelId}/reorder`, data)
  }
  const updateExerciseFile = async (levelId = 0, file = {}) => {
    return await updateData(`professional/levels/${levelId}/file`, { file }, true)
  }
  const removeExerciseFile = async (levelId = 0) => {
    return await deleteData(`professional/levels/${levelId}/file`)
  }
  const updateProdigyLevel = async (programId = 0, levelId = 0) => {
    return await updateData(`professional/programs/${programId}/prodigy`, { levelId })
  }
  const copyProgram = async (programId: number) => {
    try {
      const endpoint = `/professional/programs/${programId}/copy`
      const [error, data] = await apiService.post(endpoint)
      if (error) throw new Error(error)

      toast.clear()
      toast.success('Programa copiado con éxito')
      goToRoute('professional_programs_form', { id: data.program.id })
    } catch (error) {
      toast.clear()
      toast.error(error.message)
    }
  }
  // --------------------------------------------------------------
  return {
    // Data
    isError,
    programsListData,
    publicProgramsListData,
    programSelected,
    // Actions
    loadProgramsData,
    loadPublicProgramsData,
    loadProgramDetails,
    loadSessionsData,
    createProgram,
    updateProgram,
    deleteProgram,
    setProgramSelected,
    addLevelToProgram,
    updateLevel,
    deleteLevel,
    assignExerciseToLevel,
    removeExerciseToLevel,
    sortLevelData,
    updateExerciseFile,
    removeExerciseFile,
    copyProgram,
    updateProdigyLevel,
  }
})
