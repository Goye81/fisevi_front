import type { ProgramLevel as ProgramLevelType, LevelExercise } from '@/types/patientTypes'

export default class ProgramLevel implements ProgramLevelType {
  id: number
  order: number
  weeks: number
  finishedAt: string | null
  isRated: boolean
  sessionId: number | null
  exercises: LevelExercise[]

  constructor(data: ProgramLevel) {
    this.id = data.id
    this.order = data.order
    this.weeks = data.weeks
    this.finishedAt = data.finishedAt
    this.isRated = data.isRated
    this.sessionId = data.sessionId
    this.exercises = data.exercises
  }
}
