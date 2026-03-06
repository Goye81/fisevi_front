import { createRouter, createWebHistory } from 'vue-router'
// Main Views
import MainView from '@/views/MainView.vue'
import PatientsView from '@/views/PatientsView.vue'
import ProfessionalView from '@/views/ProfessionalView.vue'
// Child views
import { mainChildRoutes } from '@/router/mainRoutes'
import { patientChildRoutes } from '@/router/patientsRoutes'
import { professionalChildRoutes } from '@/router/professionalRoutes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: MainView,
      redirect: 'login',
      children: mainChildRoutes,
    },
    {
      path: '/patients',
      name: 'patients',
      component: PatientsView,
      redirect: 'patients/programs',
      children: patientChildRoutes,
    },
    {
      path: '/professionals',
      name: 'professionals',
      component: ProfessionalView,
      redirect: 'professionals/patients',
      children: professionalChildRoutes,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: 'login',
    },
  ],
})

export default router
