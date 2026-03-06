export type Option = {
  value: string | number
  key: string | number
  valueHtml?: string
}

export type MemoryData = {
  urlObject: string | null
  object?: HTMLAudioElement | null
}

export type Resource = {
  _id: string
  lan: Record<string, string>
}

export type SimpleResource = {
  _id: string
  name: string
}

export type ResourceOptions = {
  [key: string]: Option[]
}

export type Lan = {
  [key: string]: FileLan
}

export type CustomFile = {
  _id: string
  [key: string]: FileLan
  createdAt: Date
  updatedAt: Date
  file?: string
  thumbnail?: string
  type?: string
  __v?: number
}

export type FileLan = {
  title: string
  annotations?: string
  location?: string
  tags?: string[]
  municipality?: string
}

export type Access = {
  type: string
  users: Expires[]
}

export type Expires = {
  id: string
  expires: Date | null
}

export type FileForm = {
  _id?: string
  lan: Record<string, FileLan>
  type: string
  file: File | string
  thumbnail: File | string
  format?: string
  quality?: string
  category: string
  sections: [string]
  access: Access
}

export type Section = {
  _id: string
  name: string
  path: string
  localeName: string
  createdAt: Date
  updatedAt: Date
  __v?: number
}

export type IUser = {
  id: number
  email: string
  creationTime: string
  updateTime: string
  isActive: number
  isReady: number
  type: string
  firstName: string
  lastName: string
  fullName: string
  sex: string
  avatarId?: number
  userId?: string
  motherNames?: string
  motherPhone?: string
  motherEmail?: string
  fatherNames?: string
  fatherPhones?: string
  fatherEmail?: string
  birthDate?: string
  nutritionFile?: File
  activityFile?: File
  hospitalId?: number
}

export type IGroup = {
  _id: string
  name: string
}

export type Language = {
  _id: string
  name: string
  code: string
  createdAt: Date
  updatedAt: Date
  __v?: number
}

export type FileFilters = {
  section?: string
  title?: string
  lang?: string
  category?: string
  tags?: string
  page?: number
  limit?: number
}

export type InfoFileLan = {
  title: string
  annotations?: string
  location?: string
  tags?: SimpleResource[]
  municipality?: {
    _id: string
    name: string
  }
}

export type FileInfo = {
  _id: string
  lan: Record<string, InfoFileLan>
  category: Resource
  sections: Resource[]
  access: Access
  format?: Resource
  quality?: Resource
  file?: string
  thumbnail?: string
  type?: string
}

export type RegisterForm = {
  name: string
  surname: string
  email: string
  password: string
  confirmPassword: string
  company: string
  reasons: string
}

export type MainExtraData = {
  avatarUrl: string
  avatarId: number
}
