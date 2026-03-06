import { defineStore } from 'pinia'
import { apiService } from '@/services/api'
import { getServerFile, getUrlImage, goToRoute, loadImageFromServer } from '@/composables/utils'
import router from '@/router'
import { useToast } from 'vue-toastification'

const mountExerciseFormData = (exercise: any) => {
  const formData = new FormData()
  formData.append('name', exercise.name)
  formData.append('isActive', exercise.isActive)
  if (exercise.thumbnail) formData.append('thumbnail', exercise.thumbnail)
  formData.append('type', exercise.type)
  formData.append('points', exercise.points)
  formData.append('isPublic', exercise.isPublic)

  if (exercise.type === 'pdf') {
    formData.append('file', exercise.file)
  }

  if (exercise.type === 'you') {
    formData.append('youtubeId', exercise.youtubeId)
  }

  return formData
}

const DEFAULT_EXERCISE = Object.freeze({
  name: '',
  type: 'you',
  youtubeId: '',
  pdfFile: {
    id: null,
    filename: null,
    type: 'pdf',
  },
  videoFile: null,
  thumbnail: null,
  isActive: 1,
  isPublic: 0,
})

const toast = useToast()

export const useExerciseStore = defineStore('exerciseStore', {
  state: () => ({
    isError: false,
    currentExercise: null,
    mineExercisesData: { exercises: [], totalItems: 0 },
    publicExercisesData: { exercises: [], totalItems: 0 },
  }),

  getters: {
    mineExercises: (state) => state.mineExercisesData.exercises,
    mineExercisesTotalItems: (state) => state.mineExercisesData.totalItems,
    publicExercises: (state) => state.publicExercisesData.exercises,
    publicExercisesTotalItems: (state) => state.publicExercisesData.totalItems,
  },

  actions: {
    async loadMineExercises(params: any) {
      try {
        const endpoint = `/professional/exercises`
        const endpointParams = apiService.formatParamsToGetMethod(params)
        const [error, data] = await apiService.get(`${endpoint}${endpointParams}`)
        if (error) throw new Error(error)

        const exercises = await this.loadExerciseImages(data.exercises)
        this.mineExercisesData = { totalItems: data.totalItems, exercises }
      } catch (error) {
        console.error(error)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    async loadPublicExercises(params: any) {
      try {
        const endpoint = `/professional/exercises`
        const endpointParams = apiService.formatParamsToGetMethod(params)
        const [error, data] = await apiService.get(`${endpoint}${endpointParams}`)
        if (error) throw new Error(error)

        const exercises = await this.loadExerciseImages(data.exercises)
        this.publicExercisesData = { totalItems: data.totalItems, exercises }
      } catch (error) {
        console.error(error)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    async loadExerciseImages(exercises: any[]) {
      const defaultThumbnail = getUrlImage('@/assets/images/backgrounds/exercise-default-img.png')
      return await Promise.all(
        exercises.map(async (exercise) => {
          const image = await loadImageFromServer(exercise.thumbnailId)
          const file = exercise.pdfFile?.id > 0 ? await getServerFile(exercise.pdfFile.id) : {}
          return { ...exercise, thumbnail: image || defaultThumbnail, file }
        })
      )
    },

    resetExercise() {
      this.currentExercise = <any>{ ...DEFAULT_EXERCISE }
    },

    async loadExerciseDetails(id: number) {
      try {
        const endpoint = `/professional/exercises/${id}`
        const [error, data] = await apiService.get(endpoint)
        if (error) throw new Error(error)

        this.currentExercise = data.exercise
      } catch (error) {
        console.error(error)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    async createExercise(exercise: any) {
      try {
        const formData = mountExerciseFormData(exercise)

        const endpoint = '/professional/exercises'
        const [error, data] = await apiService.post(endpoint, formData)
        if (error) throw new Error(error)

        this.currentExercise = data.exercise // this.resetExercise()

        router.push({ name: 'professional_exercises' })
        toast.clear()
        toast.success('Ejercicio creado con éxito')
      } catch (error) {
        toast.clear()
        toast.error(error.message)
      }
    },

    async updateExercise(exercise: any) {
      try {
        const formData = mountExerciseFormData(exercise)

        const endpoint = `/professional/exercises/${exercise.id}`
        const [error, data] = await apiService.put(endpoint, formData)
        if (error) throw new Error(error)

        this.currentExercise = data.exercise // this.resetExercise()

        router.push({ name: 'professional_exercises' })
        toast.clear()
        toast.success('Ejercicio actualizado con éxito')
      } catch (error) {
        toast.clear()
        toast.error(error.message)
      }
    },

    async deleteCurrentExercise() {
      try {
        if (!this.currentExercise) throw new Error('No exercise selected')

        const { id } = this.currentExercise
        const endpoint = `/professional/exercises/${id}`
        const [error, data] = await apiService.delete(endpoint)
        if (error) {
          if (data === 400) {
            this.isError = true
            return
          }
          throw new Error(error)
        }

        this.resetExercise()
        toast.clear()
        toast.success('Ejercicio eliminado con éxito')
      } catch (error) {
        toast.clear()
        toast.error(error.message)
      }
    },

    async copyExercise(id: number) {
      try {
        const endpoint = `/professional/exercises/${id}/copy`
        const [error, data] = await apiService.post(endpoint)
        if (error) throw new Error(error)

        toast.clear()
        toast.success('Ejercicio copiado con éxito')
        goToRoute('professional_exercises_form', { id: data.exercise.id })
      } catch (error) {
        toast.clear()
        toast.error(error.message)
      }
    },

    resetError() {
      this.isError = false
    },
  },
})
