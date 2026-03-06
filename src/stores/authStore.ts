import { ref, type Ref, computed } from 'vue'
import { defineStore } from 'pinia'
import router from '@/router'
import { useToast } from 'vue-toastification'

import type { AxiosRequestConfig } from 'axios'
import type { IUser, MainExtraData } from '@/types'
import { apiService } from '@/services/api'
import { capitalizeText, cleanString, cryptUserData, getCookie, getUserData } from '@/composables/utils'

const toast = useToast()

export const useAuthStore = defineStore('auth', () => {
  // States
  const tokenError = ref(false)
  const tokenErrorType = ref('')
  const user: Ref<IUser> = ref(getUserData())
  const extraData: Ref<MainExtraData> = ref({ avatarUrl: '', avatarId: 1 })
  const accessTokenVar: Ref<string | null> = ref(getCookie('access-token'))
  const refreshTokenVar: Ref<string | null> = ref(getCookie('refresh-token'))

  // Getters
  const sharedData = computed(() => extraData.value)
  const userData = computed(() => user.value)
  const isAuthenticated = computed(() => !!(accessTokenVar.value && accessTokenVar.value?.length))
  const isAdmin = computed(() => isAuthenticated.value && user.value.type === 'adm')
  const isProfessional = computed(() => isAuthenticated.value && user.value.type === 'pro')
  const isPatient = computed(() => isAuthenticated.value && user.value.type === 'pat')
  const tokenIsError = computed(() => tokenError.value)

  // Actions
  const setUserValues = (userObj = { id: 0, firstName: '', lastName: '' }) => {
    const firstName = cleanString(userObj.firstName || '')
    const lastName = cleanString(userObj.lastName || '')
    const shortName = capitalizeText(`${firstName.split(' ')[0] || ''} ${lastName.split(' ')[0] || ''}`)
    const fullName = capitalizeText(cleanString(`${firstName} ${lastName}`))
    user.value = { ...userObj, fullName, shortName } as IUser

    if (userObj.id < 1) {
      document.cookie = 'user=;SameSite=Lax;path=/'
    } else {
      document.cookie = `user=${cryptUserData(user.value)};Secure;SameSite=Lax;path=/`
    }
  }

  const setTokenValues = (token: string, refreshToken: string, refreshTokenExpires: string | null = null) => {
    if (token.length && refreshToken.length && refreshTokenExpires) {
      document.cookie = `access-token=${token};Secure;SameSite=Lax;path=/`
      document.cookie = `refresh-token=${refreshToken};Secure;SameSite=Lax;Expires=${new Date(
        refreshTokenExpires
      ).toUTCString()};path=/`
      accessTokenVar.value = token
      refreshTokenVar.value = refreshToken
    } else {
      document.cookie = 'access-token=;SameSite=Lax;path=/'
      document.cookie = 'refresh-token=;SameSite=Lax;path=/'
      accessTokenVar.value = null
      refreshTokenVar.value = null
    }
  }

  const setSharedData = (key: string, value: any) => {
    extraData.value = { ...extraData.value, [key]: value }
  }

  const cleanFilters = () => {
    ;[
      'patient_filters',
      'exercise_filters',
      'program_filters',
      'advice_filters',
      'hospital_filters',
      'professional_filters',
    ].forEach((filterKey) => localStorage.removeItem(filterKey))
  }

  // ENDPOINTS

  const login = async (email?: string, password?: string) => {
    try {
      const endpoint = '/auth/login'
      const body = { email, password }
      const [error, data] = await apiService.post(endpoint, body)
      // debugger
      if (error) throw new Error(error)

      const { user, tokens } = data
      setUserValues(user)
      setTokenValues(tokens.access.token, tokens.refresh.token, tokens.refresh.expires)

      cleanFilters()
      const ROUTES_BY_USER_TYPE: any = {
        adm: 'professional_patients',
        pro: 'professional_patients',
        pat: 'patients_program_list',
      }
      const route = ROUTES_BY_USER_TYPE[user.type]
      if (!route) throw new Error('Invalid user type')

      router.push(route)
      toast.success('Has iniciado sesión con éxito')
    } catch (e) {
      toast.clear()
      toast.error('Usuario o contraseña incorrectos')
      console.error(e)
    }
  }

  const logoutWithoutRedirect = async () => {
    try {
      if (!refreshTokenVar.value) return

      const endpoint = '/auth/logout'
      const body = { refreshToken: refreshTokenVar.value }
      const [error] = await apiService.post(endpoint, body)
      if (error) {
        throw new Error(error)
      }

      setUserValues()
      setTokenValues('', '')
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
      console.error(e)
    }
  }

  const logout = async () => {
    try {
      if (!refreshTokenVar.value) return

      const endpoint = '/auth/logout'
      const body = { refreshToken: refreshTokenVar.value }
      await apiService.post(endpoint, body)

      setUserValues()
      setTokenValues('', '')

      router.push({ name: 'main_login' }).catch(() => {})
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
      console.error(e)
    }
  }

  const refreshToken = async (config?: AxiosRequestConfig) => {
    try {
      if (!refreshTokenVar.value) return

      const endpoint = '/auth/refresh-token'
      const body = { refreshToken: refreshTokenVar.value }
      const [error, data] = await apiService.post(endpoint, body, config)

      if (error) {
        throw new Error(error)
      }

      const { tokens } = data
      setTokenValues(tokens.access.token, tokens.refresh.token, tokens.refresh.expires)
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
      console.error(e)
    }
  }

  const register = async (form: any) => {
    try {
      const endpoint = '/auth/complete-profile'
      const [error] = await apiService.post(endpoint, form)
      if (error) {
        throw new Error(error)
      }
      toast.clear()
      toast.success('La contraseña se ha creado con éxito')
      router.push({ name: 'main_login' }) //.catch(() => {})
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
      console.error(e)
    }
  }

  const forgotPassword = async (email: string) => {
    try {
      const endpoint = '/auth/forgot-password'
      const [error] = await apiService.post(endpoint, { email })
      if (error) {
        throw new Error(error)
      }

      router.push({ name: 'main_login' }) //.catch(() => {})
      toast.success('Te hemos enviado un mensaje. ¡Comprueba tu email!')
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
      console.error(e)
    }
  }

  const changePassword = async (password: string, confirmPassword: string, token: string) => {
    try {
      const endpoint = '/auth/reset-password'
      const body = { token, password, confirmPassword }
      const [error] = await apiService.post(endpoint, body)
      if (error) {
        throw new Error(error)
      }
      toast.clear()
      toast.success('La contraseña se ha restablecido con éxito')
      router.push({ name: 'main_login' }) //.catch(() => {})
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error')
      console.error(e)
    }
  }

  const checkResetPassToken = async (token: string) => {
    try {
      const endpoint = '/auth/check-reset-password-token'
      const body = { token }
      const [error] = await apiService.post(endpoint, body)
      if (error) {
        tokenError.value = true
        throw new Error(error)
      }

      // router.push('/') //.catch(() => {})
    } catch (e) {
      toast.clear()
      toast.error('Se ha producido un error. Vuelve a solicitar un cambio de contraseña y prueba con otro enlace.')
      console.error(e)
    }
  }

  const checkCompleteProfileToken = async (token: string) => {
    try {
      const endpoint = '/auth/check-complete-profile-token'
      const body = { token }
      const [error, data] = await apiService.post(endpoint, body)

      if (error) {
        if (data === 401) {
          if (error === 'Token expirado') {
            tokenErrorType.value = 'expired'
          }
          if (error === 'Token no encontrado') {
            tokenErrorType.value = 'not-found'
          }
          //toast.error('Token expirado')
          tokenError.value = true
        }
        throw new Error(error)
      }

      setUserValues(data?.user ?? {})
    } catch (e) {
      // toast.error('Se ha producido un error')
      console.log(e)
      // router.push({ name: 'main_login' }) //.catch(() => {})
    }
  }

  //*** MOVE USER DATA TO A USER STORE */
  const fetchUser = async () => {
    try {
      if (!accessTokenVar.value) return

      const endpoint = '/users/profile'
      const [error, data] = await apiService.get(endpoint)
      if (error) throw new Error(error)

      user.value = data.user
    } catch (e) {
      console.error(e)
      toast.clear()
      toast.error('Se ha producido un error')
    }
  }

  const changeUserPassword = async (password: string, confirmPassword: string) => {
    try {
      const endpoint = '/users/reset-password'
      const body = { password, confirmPassword }
      const [error] = await apiService.post(endpoint, body)
      toast.clear()
      toast.success('Contraseña actualizada con éxito')
      if (error) throw new Error(error)
    } catch (e) {
      console.error(e)
      toast.clear()
      toast.error('Se ha producido un error')
    }
  }

  const changeUserData = async (fields: any) => {
    try {
      if (!accessTokenVar.value) return

      const endpoint = '/users/profile'
      const [error, data] = await apiService.post(endpoint, fields)
      if (error) throw new Error(error)

      setUserValues({ ...user.value, avatarId: data.user.avatarId })
      toast.success('Avatar guardado con éxito')
    } catch (e) {
      console.error(e)
      toast.clear()
      toast.error('Se ha producido un error')
    }
  }

  // --------------------------------------------------------------
  return {
    // Getters
    userData,
    sharedData,
    isAdmin,
    isProfessional,
    isPatient,
    isAuthenticated,
    tokenIsError,
    tokenErrorType,
    // Actions
    login,
    register,
    logout,
    logoutWithoutRedirect,
    refreshToken,
    fetchUser,
    forgotPassword,
    changePassword,
    checkResetPassToken,
    checkCompleteProfileToken,
    setSharedData,
    changeUserPassword,
    changeUserData,
  }
})
