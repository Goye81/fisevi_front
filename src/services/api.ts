import axiosInstance from '@/config/axiosConfig'
import type { AxiosInstance, AxiosRequestConfig } from 'axios'

export default class ApiService {
  private readonly axiosInstance: AxiosInstance

  constructor() {
    this.axiosInstance = axiosInstance
  }

  private async axiosCall<T>(config: AxiosRequestConfig) {
    try {
      const { data, headers }: any = await this.axiosInstance.request<T>(config)

      if (config?.responseType === 'blob') {
        return [null, data, { headers }]
      }

      return [null, data?.data, { headers }]
    } catch (error) {
      return [error.response?.data?.data?.message ?? 'Ha ocurrido un error', error.response?.status]
    }
  }

  public formatParamsToGetMethod(params: any) {
    const paramsFormatted = Object.entries(params).map(([key, value]) => {
      if (value === null || value === undefined) return null

      // todo: check if value is an array

      // todo: check if value is an object

      // if (typeof value === 'boolean') return `${key}=${Number(value)}`

      const param = encodeURIComponent(String(value).trim())
      return `${key}=${param}`
    })

    const validParams = paramsFormatted.filter((value) => value)

    return `?${validParams.join('&')}`
  }

  public async get<T>(url: string, config?: AxiosRequestConfig) {
    return this.axiosCall<T>({ ...config, url, method: 'GET' })
  }

  public async post<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    return this.axiosCall<T>({ ...config, url, method: 'POST', data })
  }

  public async put<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    return this.axiosCall<T>({ ...config, url, method: 'PUT', data })
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig) {
    return this.axiosCall<T>({ ...config, url, method: 'DELETE' })
  }
}

export const apiService = new ApiService() // can be replaced by static class
