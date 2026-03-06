import HomeView from '@/views/mainViews/HomeView.vue'
import CompleteProfileView from '@/views/mainViews/CompleteProfileView.vue'
import ForgotPassView from '@/views/mainViews/ForgotPassView.vue'
import ResetPassView from '@/views/mainViews/ResetPassView.vue'

export const mainChildRoutes = [
  {
    path: 'login',
    name: 'main_login',
    component: HomeView,
  },
  {
    path: 'complete-profile/:token',
    name: 'main_profile',
    component: CompleteProfileView,
  },
  {
    path: 'forgot-password',
    name: 'main_forgotPassword',
    component: ForgotPassView,
  },
  {
    path: 'reset-password/:token',
    name: 'main_resetPassword',
    component: ResetPassView,
  },
]
