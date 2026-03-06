import type { LevelSession as LevelSessionType } from '@/types/patientTypes'

export default class LevelSession implements LevelSessionType {
  id: number | null
  startedAt: string | null
  finishedAt: string | null

  constructor(data: LevelSession) {
    this.id = data.id
    this.startedAt = data.startedAt
    this.finishedAt = data.finishedAt
  }
}
