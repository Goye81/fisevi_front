import { apiService } from '@/services/api'
import { useToast } from 'vue-toastification'
const toast = useToast()

const formDataHeader = { headers: { 'Content-Type': 'multipart/form-data' } }

const objectToForm = (obj: {}) => {
  const formData = new FormData()
  Object.keys(obj).forEach((key) => formData.append(key, obj[key]))
  return formData
}

const saveData = async (url, data, isCreate, config = undefined) => {
  try {
    const [error, result] = await apiService[isCreate ? 'post' : 'put'](url, data, config)
    if (error) {
      toast.clear()
      toast.error(error || 'Ha ocurrido un error')
      return {}
    }
    return result || {}
  } catch (error) {
    toast.clear()
    toast.error(error || 'Ha ocurrido un error')
  }
  return {}
}

export async function createData(url: string, obj: object = {}, parseToFormData = false) {
  return parseToFormData ? saveData(url, objectToForm(obj), true, formDataHeader) : saveData(url, obj, true)
}

export async function updateData(url: string, obj: object = {}, parseToFormData = false) {
  return parseToFormData ? saveData(url, objectToForm(obj), false, formDataHeader) : saveData(url, obj, false)
}

export async function loadData(url: string, key = '', defaultValue?: any) {
  try {
    const [error, result] = await apiService.get(url)
    if (error) {
      toast.clear()
      toast.error(error || 'Ha ocurrido un error')
      return defaultValue
    }
    return (key.length ? result[key] : result) || defaultValue
  } catch (error) {
    toast.clear()
    toast.error(error || 'Ha ocurrido un error')
  }
  return defaultValue
}

export async function deleteData(url: string) {
  try {
    const [error, result] = await apiService.delete(url)
    if (error) {
      toast.clear()
      toast.error(error || 'Ha ocurrido un error')
      return false
    }
    return result?.data || true
  } catch (error) {
    toast.clear()
    toast.error(error || 'Ha ocurrido un error')
  }
  return false
}
