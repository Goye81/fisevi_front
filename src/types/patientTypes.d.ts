export type PDFFile = {
  id: number
  fileName: string
  type?: string
}

export type LevelSession = {
  id: number | null
  startedAt: string | null
  finishedAt: string | null
}

export type LevelExercise = {
  id: number
  name: string
  thumbnailId: number | null
  thumbnail?: string
  type: 'pdf' | 'you' | 'rating'
  pdfFile?: PDFFile
  videoId?: string
}

export type ProgramLevel = {
  id: number
  order: number
  weeks: number
  finishedAt: string | null
  isRated: boolean
  sessionId: number | null
  exercises: LevelExercise[]
}

export type Program = {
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
}
