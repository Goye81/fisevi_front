import axios from 'axios'
import { useAuthStore } from '@/stores/authStore'
import { getCookie } from '@/composables/utils'

// eslint-disable-next-line no-undef
const instance = axios.create({ baseURL: process.env.VITE_API_URL })

instance.interceptors.request.use((config) => {
  const configuration = config
  const token = getCookie('access-token')
  if (token && config.url !== '/auth/refresh-token') {
    configuration.headers.Authorization = `Bearer ${token}`
  }

  return configuration
})

instance.interceptors.response.use(
  (response) => response,
  async (err) => {
    const authStore = useAuthStore()
    const originalRequest = err.config
    if (err.response.status === 401 && !originalRequest._retry && !originalRequest.url.includes('auth')) {
      originalRequest._retry = true
      await authStore.refreshToken(originalRequest)

      return instance(originalRequest)
    }
    if (err.response.status === 401 && originalRequest._retry) {
      await authStore.logout()
    }
    return Promise.reject(err)
  }
)

export default instance
