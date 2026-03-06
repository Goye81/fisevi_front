import type { LevelExercise as LevelExerciseType, PDFFile } from '@/types/patientTypes'

export default class LevelExercise implements LevelExerciseType {
  id: number
  name: string
  thumbnailId: number | null
  thumbnail?: string
  type: 'pdf' | 'you' | 'rating'
  pdfFile?: PDFFile
  videoId?: string

  constructor(data: LevelExerciseType) {
    this.id = data.id
    this.name = data.name
    this.thumbnailId = data.thumbnailId
    this.thumbnail = data.thumbnail
    this.type = data.type
    this.pdfFile = data?.pdfFile
    this.videoId = data?.videoId
  }
}
