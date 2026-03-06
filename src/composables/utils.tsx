import router from '@/router'
// import { array } from 'yup'
import { useRoute } from 'vue-router'
import { validDate } from '@/composables/validator'
import { apiService } from '@/services/api'

export const SORT_DESC = 'desc'
export const SORT_ASC = 'asc'

export function cleanString(text: string) {
  return text.replace(/\s+/g, ' ').trim()
}

export function getInitials(text: string) {
  const words = cleanString(text).split(/(?=[A-Z])/)
  return (
    (words[0] || [''])[0] + // First letter
    ((words[1] || [])[0] || (words[0] || [])[1] || '')
  ) // Second capital or lowercase letter available
    .toUpperCase()
}

export function getCookie(name: string) {
  const cookies = document.cookie.split(';')
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].split('=')
    if (name === cookie[0].trim()) {
      const result = cookie[cookie.length - 1]
      return result.length > 0 ? result : ''
    }
  }
  return ''
}

export function cryptUserData(user: any, encrypt = true) {
  const extrakey = 'XD_'
  return encrypt
    ? `${btoa(JSON.stringify(user)).split('').reverse().join('')}${extrakey}`
    : JSON.parse(atob(user.replace(extrakey, '').split('').reverse().join('')))
}

export function getUserData() {
  try {
    return cryptUserData(getCookie('user'), false)
  } catch (e) {
    return { id: 0, type: '', username: '' }
  }
}

export function goToRoute(name: string, params = {}, forceReload = false) {
  router.push({ name, params }).catch(() => {})
  if (forceReload) setTimeout(() => window.location.reload(), 100)
}

export function getRouteUrl(name: string, params = {}) {
  return router.resolve({ name, params }).href
}

export function getUrlImage(relativePath: string) {
  return new URL(relativePath.replace('@', './src'), window.location.origin).href
}

export const IntCollator = new Intl.Collator('es', { numeric: true, sensitivity: 'base' })

export function sortObjectArray(arr: any[], key: string, asc: boolean) {
  return asc
    ? arr.sort((a, b) => IntCollator.compare(a[key], b[key]))
    : arr.sort((a, b) => IntCollator.compare(b[key], a[key]))
}

export function isWordInText(word: string, text: string) {
  return text.toLowerCase().search(cleanString(word.toLocaleLowerCase())) > -1
}

export function roundNumber(number: number = 0, digits: number = 2) {
  const exponent = 10 ** digits
  return Math.round(number * exponent) / exponent
}

export function getGenderText(gender: string) {
  return {
    male: 'Hombre',
    female: 'Mujer',
  }[gender]
}

export function getCurrentAge(date: string | Date) {
  if (!validDate(date)) return 0

  const ageDif = Date.now() - new Date(date).getTime()
  const age = new Date(ageDif).getUTCFullYear() - 1970
  return isNaN(age) || age < 0 || age > 112 ? 0 : age
}

export function getRouteParams() {
  return useRoute().params
}

export function getCurrentDateFormat() {
  return dateFormat(new Date())
}

export function dateFormat(date: Date | string) {
  if (!date) return ''
  let dateObj
  if (typeof date === 'object') dateObj = date
  else {
    if (!validDate(date)) return ''
    dateObj = new Date(date)
  }
  return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(
    dateObj.getDate()
  ).padStart(2, '0')}`
}

export function dateTimeFormat(date: Date | string) {
  if (!date) return ''
  let dateObj
  if (typeof date === 'object') dateObj = date
  else {
    if (!validDate(date)) return ''
    dateObj = new Date(date)
  }

  const time = `${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`
  return `${dateFormat(dateObj)} ${time}`
}

export function dateFormatAlt(date: Date | string) {
  if (!date) return ''
  let dateObj
  if (typeof date === 'object') dateObj = date
  else {
    if (!validDate(date)) return ''
    dateObj = new Date(date)
  }
  return `${String(dateObj.getDate()).padStart(2, '0')}/${String(dateObj.getMonth() + 1).padStart(
    2,
    '0'
  )}/${dateObj.getFullYear()}`
}

export function numberFormat(num = 0) {
  return num
    .toString()
    .replace('.', ',')
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

export function getIMC(obj: any) {
  const { weight, height } = obj
  if (!weight || isNaN(weight) || !height || isNaN(height)) return '--'

  return numberFormat(roundNumber(weight / (height / 100) ** 2, 2))
}

export function copyJsonFile(obj: any) {
  return JSON.parse(JSON.stringify(obj))
}

export async function getServerFile(fileId: number): Promise<Blob | null> {
  try {
    if (fileId === null || fileId === undefined) return null

    const [error, data] = await apiService.get(`/files/${fileId}`, { responseType: 'blob' })
    if (error) throw new Error(error)

    return typeof data === 'object' ? data : null
  } catch (e) {
    console.error(e)
    return null
  }
}

export async function loadImageFromServer(fileId: number): Promise<String | null> {
  try {
    if (fileId === null || fileId === undefined) return null

    const [error, data] = await apiService.get(`/files/${fileId}`, { responseType: 'blob' })
    if (error) throw new Error(error)

    if (!data) throw new Error('No se pudo cargar la imagen')

    return blobToUrl(data)
  } catch (e) {
    console.error(e)
    return null
  }
}

export async function loadItemsWithThumbnail(items: any[], defaultImage?: string) {
  return await Promise.all(
    items.map(async (item) => {
      return await loadItemWithImage(item, defaultImage)
    })
  )
}

export async function loadItemWithImage(item: any, defaultImage: null) {
  const thumbnail = await loadImageFromServer(item?.thumbnailId)
  return { ...item, thumbnail: thumbnail || defaultImage }
}

export async function loadItemsWithFile(items: any[]) {
  return await Promise.all(
    items.map(async (item) => {
      return await loadItemWithFile(item)
    })
  )
}

export async function loadItemWithFile(item: any) {
  const file = await getServerFile(item?.fileId)
  return { ...item, file: blobToUrl(file) }
}

export function blobToFile(blob: Blob, filename: string) {
  return new File([blob], filename, { type: blob.type })
}

export function blobToUrl(blobObj: Blob) {
  try {
    if (!blobObj) throw new Error('Falta el paramentro blobObj')

    if (typeof blobObj !== 'object') throw new Error('El parametro blobObj no es un objeto')

    return (URL || webkitURL).createObjectURL(blobObj)
  } catch (e) {
    return null
  }
}

export function isValidEmail(email: string) {
  const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
  return email.match(regex)
}

export function capitalizeText(text: string) {
  return text.replace(/(^\w{1})|(\s+\w{1})/g, (letter) => letter.toUpperCase())
}

export function isInteger(value: string) {
  if (isNaN(Number(value))) return false

  const x = parseFloat(value)
  return (x | 0) === x
}

export function getHospitalNameById(hospitals, id) {
  const found = hospitals.find((hospital) => `${hospital.id}` === `${id}`)
  return found ? found?.name : ''
}

export function getFileName(fileName = '') {
  const fileNameCleaned = (fileName || '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[/\\?%*:|"<>'+=]/g, '_')

  return `${fileNameCleaned} (${dateFormat(new Date())})`
}

export function getMonday(date) {
  const d = new Date(date)
  const day = d.getDay()
  return dateFormat(new Date(d.setDate(d.getDate() - day + (!day ? -6 : 1))))
}

export function lastSunday(date) {
  const d = new Date(date)
  return new Date(d.setDate(d.getDate() - d.getDay()))
}

export function nextSunday(date) {
  const dateObj = new Date(date)
  return dateFormat(new Date(dateObj.setDate(dateObj.getDate() + ((7 - dateObj.getDay()) % 7))))
}

export function getMonthAgoDate() {
  const daysAgo = 30
  const millisecodsIn24h = 86_400_000
  const weeksAgo = daysAgo * millisecodsIn24h
  return new Date(lastSunday(new Date()).getTime() - weeksAgo)
}
