import type { Program as ProgramType } from '@/types/patientTypes'

export const STATUS: Record<string, number> = Object.freeze({
  READY: 0, // Ready. It means the program has been assigned to the patient and he/she can start doing it or he/she is already doing it.
  FEEDBACK: 1, //. It means the patient has done all the exercises and he/she must give feedback, i. e., fill in the program evaluation form.
  COMPLETED: 2, //. It means the patient has completed the program completely, including the feedback.
  DISABLED: 3, //. It means the User-Program has been disabled by the proffesional or by an administrator. It's used when the patient has not completed the program but the professional wants to make it fully visible to the patient and wants to assign another program to him/her.
})

export default class Program implements ProgramType {
  id: number
  name: string
  description: string
  startAt: string | null
  finishAt: string | null
  thumbnailId?: number
  thumbnail?: Blob | null
  fileId?: number
  file?: Blob | null
  level?: { current: number; total: number }
  status?: number

  constructor(data: ProgramType) {
    this.id = data.id
    this.name = data.name
    this.description = data.description
    this.startAt = data.startAt
    this.finishAt = data.finishAt
    this.thumbnailId = data.thumbnailId
    this.thumbnail = data.thumbnail
    this.fileId = data.fileId
    this.file = data.file
    this.level = data.level
    this.status = Object.values(STATUS).includes(Number(data.status)) ? data.status : STATUS.DISABLED
  }

  isActive() {
    return this.status === STATUS.READY || this.status === STATUS.FEEDBACK
  }

  static getActiveStatus() {
    return [STATUS.READY, STATUS.FEEDBACK]
  }

  getStatusText() {
    if (this.status === STATUS.READY) return 'En marcha...'
    if (this.status === STATUS.FEEDBACK) return 'En marcha...'
    if (this.status === STATUS.COMPLETED) return 'Finalizado'
    if (this.status === STATUS.DISABLED) return 'Desactivado'

    return 'Desactivado'
  }
}
