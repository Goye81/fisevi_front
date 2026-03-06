import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Toast from 'vue-toastification'

import App from './App.vue'
import router from './router'
import FontAwesomeIcon from '@/config/fontawesomeIcons'
import { makeServer } from './mocks/server'

import 'vue-toastification/dist/index.css'
import './assets/styles/app.scss'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

if (import.meta.env.MODE === 'offline') {
  makeServer()
}

const toastOptions = {
  position: 'bottom-right',
  timeout: 4000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: false,
  closeButton: 'button',
  rtl: false,
}

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Toast, toastOptions)
app.component('VueDatePicker', VueDatePicker)
app.component('Icon', FontAwesomeIcon)

app.mount('#app')
