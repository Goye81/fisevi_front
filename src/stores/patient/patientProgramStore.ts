import { defineStore } from 'pinia'
import { apiService } from '@/services/api'
import { getUrlImage, loadItemsWithFile, loadItemsWithThumbnail, loadItemWithImage } from '@/composables/utils'
import { useToast } from 'vue-toastification'

import type { LevelSession, LevelExercise, ProgramLevel } from '@/types/patientTypes'

const RATING_EXERCISE = <LevelExercise>{
  id: -1,
  name: 'Valora este reto',
  type: 'rating',
  thumbnailId: null,
}

const calculateWeeksInterval = (levels: LevelExercise[]) => {
  let previousWeeks = 0

  return levels.map((level) => {
    const weeks = level?.weeks ?? 0
    const intervalWeeks = [...Array(weeks).keys()].map((i) => ++i + previousWeeks).join(' y ')
    previousWeeks += weeks
    return { ...level, intervalWeeks }
  })
}

const toast = useToast()

export const usePatientProgramStore = defineStore('patientProgram', {
  state: () => {
    return {
      programs: <any[]>[],
      programsAchievements: <any[]>[],
      program: null,
      levels: <ProgramLevel[]>[],
      currentLevel: <ProgramLevel | null>null,
      currentExercise: <LevelExercise | null>null,
      currentSession: <LevelSession>{
        id: null,
        startedAt: null,
        finishedAt: null,
      },
      rateInfo: {},
    }
  },

  getters: {
    getLevelById(state) {
      return (levelId: number) => state.levels.find((l) => l.id === levelId) ?? null
    },

    getAvailableLevelExercises() {
      return (levelId: number) => {
        const level = this.getLevelById(levelId)
        if (!level) return []

        const { exercises } = level
        const firstExercise = exercises[0]

        if (!level.finishedAt) return [firstExercise]
        return exercises
      }
    },

    getNextExercise() {
      return (levelId: number, index: number) => {
        const level = this.getLevelById(levelId)
        if (!level) return null

        const { exercises } = level
        const exerciseIndex = exercises[index + 1] ? index : -1
        if (exerciseIndex === -1) return null

        const nextExercise = exercises[exerciseIndex + 1]
        return nextExercise ?? null
      }
    },

    isLastExercise() {
      return (levelId: number, index: number) => {
        const level = this.getLevelById(levelId)
        if (!level) return null

        const { exercises } = level
        const lastExercise = exercises[exercises.length - 1]
        return lastExercise?.index === index
      }
    },

    getProgress(state) {
      return () => {
        if (!state.currentLevel) return 0

        if (state.currentExercise?.type === RATING_EXERCISE.type) return 100

        const exercises = state.currentLevel?.exercises ?? []
        const exerciseId = state.currentExercise?.index
        const exerciseIndex = exercises.findIndex((e) => e.index === exerciseId)

        if (exerciseIndex === -1) return 0

        return Math.round((exerciseIndex / exercises.length) * 100)
      }
    },
  },

  actions: {
    openExercise(levelId: number, index: number) {
      try {
        const level = this.getLevelById(levelId)
        if (!level) throw new Error('Level not found')

        const availableExercises = this.getAvailableLevelExercises(levelId)
        const exercise = availableExercises.find((e: any) => e.index === index)
        if (!exercise) throw new Error('Exercise not found')

        this.currentLevel = level
        this.currentExercise = exercise
        this.currentSession.id = this.currentLevel.sessionId

        if (!this.currentLevel?.finishedAt) {
          this.startSession()
        }
      } catch (e) {
        console.error(e)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    closeExercise() {
      this.currentLevel = null
      this.currentExercise = null
    },

    loadNextExercise() {
      try {
        if (!this.currentLevel) throw new Error('Level is not defined')
        if (!this.currentExercise) throw new Error('Exercise is not defined')

        const { id: levelId } = this.currentLevel
        const { index } = this.currentExercise
        const nextExercise = this.getNextExercise(levelId, index)

        if (!this.isLastExercise(levelId, index)) {
          this.currentExercise = nextExercise
          return
        }

        if (this.currentLevel.isRated) {
          this.currentExercise = null
          return
        }

        this.loadRatingExercise()
      } catch (e) {
        console.error(e)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    openRating(levelId: number) {
      try {
        const level = this.getLevelById(levelId)
        if (!level) throw new Error('Level not found')

        this.currentLevel = level
        this.currentExercise = RATING_EXERCISE
        this.currentSession.id = this.currentLevel.sessionId
      } catch (e) {
        console.error(e)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    startSession() {
      this.currentSession.startedAt = new Date().toISOString()
    },

    finishSession() {
      this.currentSession.finishedAt = new Date().toISOString()
    },

    async fetchPrograms() {
      try {
        const endpoint = '/patient/assigned-programs'
        const [error, data] = await apiService.get(endpoint)
        if (error) throw new Error(error)

        const defaultThumbnail = getUrlImage('@/assets/images/backgrounds/program-default-img.jpeg')
        const programs = await loadItemsWithFile(data?.programs ?? [])
        this.programs = await loadItemsWithThumbnail(programs, defaultThumbnail)
      } catch (e) {
        console.error(e)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    async fetchProgramsAchievements() {
      try {
        const endpoint = '/patient/assigned-programs?extra=1'
        const [error, data] = await apiService.get(endpoint)
        if (error) throw new Error(error)

        const defaultThumbnail = getUrlImage('@/assets/images/backgrounds/program-default-img.jpeg')
        const programs = await loadItemsWithThumbnail(data?.programs ?? [], defaultThumbnail)
        this.programsAchievements = programs.map((program) => ({
          ...program,
          totalPoints: +(program.totalPoints || 0),
          medalsEarned: (program.medals || []).reduce((acc, cur) => acc + cur.totalReceived, 0),
          medals: (program.medals || []).map((medal) => ({
            ...medal,
            image: getUrlImage(`@/assets/images/achievements/${medal.code}.svg`),
            totalReceived: +medal.totalReceived,
          })),
        }))
      } catch (e) {
        console.error(e)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    async fetchPatientProgram(patientProgramId: number, loadFiles: boolean = true) {
      try {
        this.currentLevel = null
        this.currentExercise = null

        const endpoint = `/patient/assigned-programs/${patientProgramId}`
        const [error, data] = await apiService.get(endpoint)
        if (error) throw new Error(error)
        let levels = data?.levels ?? []
        this.program = data?.program ?? null

        if (loadFiles) {
          const defaultThumbnail = getUrlImage('@/assets/images/backgrounds/program-default-img.jpeg')
          this.program = await loadItemWithImage(data?.program ?? null, defaultThumbnail)
          const levelsWithFiles = await loadItemsWithFile(data?.levels ?? [])
          levels = calculateWeeksInterval(levelsWithFiles)
        }

        this.levels = levels.map((level) => ({
          ...level,
          exercises: level.exercises.map((exercise, index) => ({ ...exercise, index })),
        }))
      } catch (e) {
        console.error(e)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    async loadRatingExercise() {
      try {
        if (!this.currentLevel) throw new Error('Level is not defined')

        if (!this.currentLevel.finishedAt) {
          this.finishSession()
          await this.sendLevelSession(this.currentLevel.id)
        }

        this.currentExercise = RATING_EXERCISE
      } catch (e) {
        console.error(e)
        toast.clear()
        toast.error('Se ha producido un error')
      }
    },

    async sendLevelSession(levelId: number) {
      try {
        const { startedAt, finishedAt } = this.currentSession

        if (!startedAt || !finishedAt) throw new Error('Session fails')

        const patientProgramId = this.program?.id ?? null
        const endpoint = `/patient/level/${levelId}/session`
        const [error, data] = await apiService.post(endpoint, { startedAt, finishedAt, patientProgramId })
        if (error) throw new Error(error)

        this.currentSession.id = data?.session?.id ?? null
        this.currentLevel.finishedAt = finishedAt
      } catch (e) {
        toast.clear()
        toast.error('Se ha producido un error al terminar los ejercicios')
        console.error(e)
      }
    },

    async sendRating(values: any) {
      try {
        this.rateInfo = {}
        if (!this.currentLevel) throw new Error('Level is not defined')

        const { id: sessionId } = this.currentSession
        if (!sessionId) throw new Error('Session id is not defined')

        const endpoint = `/patient/session/${sessionId}/rating`
        const [error, data] = await apiService.post(endpoint, values)
        if (error) throw new Error(error)

        this.rateInfo = data.rateInfo
        // this.currentLevel.isRated = true
        this.currentExercise = null
        this.currentLevel = null
        toast.clear()
        toast.success('Se ha enviado la valoración con éxito')
      } catch (e) {
        toast.clear()
        toast.error('Se ha producido un error al enviar la valoración')
        console.error(e)
      }
    },

    async sendProgramRating(programId: number, values: any) {
      try {
        const endpoint = `/patient/assigned-programs/${programId}/rating`
        const [error, data] = await apiService.post(endpoint, values)
        if (error) throw new Error(error)
        toast.clear()
        toast.success('Se ha enviado la valoración con éxito')
        return data
      } catch (e) {
        toast.clear()
        toast.error('Se ha producido un error al enviar la valoración')
        console.error(e)
      }
      return { ratingId: 0, totalPoints: 0 }
    },
  },
})
