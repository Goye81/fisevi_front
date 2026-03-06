import { array } from 'yup'

export type ProfessionalExtraData = {
  currentPage: string
  isMenuOpen: boolean
}

export type CellItem = {
  header: string
  allowSort: boolean
  currentSort: boolean
  sortAsc: boolean
  className: string
  type: string
  key: string
  maxValue: number
}

export type PatientPersonalData = {
  firstName: string
  lastName: string
  sex: string
  email: string
  userId?: string
  birthDate: string | Date
  avatarId?: number
  isActive?: number
  motherNames?: string
  motherPhone?: string
  motherEmail?: string
  fatherNames?: string
  fatherPhones?: string
  fatherEmail?: string
  hospitalId: number
  generalActivity?: number
  generalactivity?: number
  activityFile?: number
  activityLink?: string
  activityLinkName?: string
  nutritionFile?: number
  nutritionLink?: string
  nutritionLinkName?: string
  nutritionFileName?: string
  activityFileName?: string
}

export type userData = {
  id?: number
  type?: string
  avatarNumber?: number
  username?: string
}

export type ProfessionalPatientData = {
  personalData: PatientPersonalData & userData
  somatometries: array
  programs: array
}

export type SomatometryData = {
  date: string | Date
  age?: number | undefined
  tanner?: string
  height?: number | undefined
  weight?: number | undefined
  body_fat?: number | undefined
  vo2Max?: number | undefined
}

export type createAndUpdateInfo = {
  creationTime?: string
  updateTime?: string
  creationUser?: string
  updateUser?: string
}

export type ExerciseData = {
  name: string
  isActive: number
  type: string
  thumbnail: File
  videoFile: File
  youtubeId: string
  pdfFile: File
  isPublic: number
} & createAndUpdateInfo

export type HospitalData = {
  id?: number
  name: string
  province: string
} & createAndUpdateInfo

export type ProfessionalData = {
  id?: number
  firstName: string
  lastName: string
  type: string
  email: string
  hospitalId: number | null
  isActive: number
  isReady: number
} & createAndUpdateInfo

export type ProgramData = {
  program: {
    name: string
    description: string
    category: string
    file?: File
    thumbnail?: File
    isReady: number
    isPublic: number
    isActive: number
    isAssigned?: number
    medalProdigyLevel?: number
  } & createAndUpdateInfo
  levels: ProgramDataLevels[]
}

export type ProgramDataLevels = {
  explanation?: File
  exercises?: []
  weeks?: string
  minChallenges?: string
}
