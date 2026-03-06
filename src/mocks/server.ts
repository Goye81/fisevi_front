import { createServer } from 'miragejs'
import mockServices from './services'

export function makeServer({ environment = 'development' } = {}) {
  const server = createServer({
    environment,

    routes() {
      this.namespace = 'api'

      this.passthrough((request) => {
        const valid = ['https://i.imgur.com'].some((r) => {
          const route = new RegExp(`${r}/.*`)
          return request.url.match(route)
        })

        return valid
      })

      mockServices.fileServices(this)

      mockServices.authServices(this)
      mockServices.userServices(this)
      mockServices.programService(this)
      mockServices.exerciseService(this)
      mockServices.levelService(this)
      mockServices.hospitalService(this)

      mockServices.patientProgramService(this)
    },
  })

  // server.timing = 3000;
  return server
}
