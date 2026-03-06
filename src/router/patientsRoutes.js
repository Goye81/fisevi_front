import ProgramsView from '@/views/patientView/userPrograms/IndexView.vue'
import ProgramIndexView from '@/views/patientView/userPrograms/ProgramIndexView.vue'
import ProgramCurrentLevelView from '@/views/patientView/userPrograms/CurrentLevelView.vue'
import ProgramRatingView from '@/views/patientView/userPrograms/RatingView.vue'
import ChallengeAchievementView from '@/views/patientView/challenge/AchievementView.vue'
import AdviceView from '@/views/patientView/advice/AdviceView.vue'
import HelpView from '@/views/patientView/HelpView.vue'
import AchievementView from '@/views/patientView/AchievementView.vue'
import ProfileIndexView from '@/views/patientView/profile/IndexView.vue'
import ProfileFormView from '@/views/patientView/profile/FormView.vue'

export const patientChildRoutes = [
  {
    path: 'programs',
    name: 'patients_program_list',
    component: ProgramsView,
  },
  {
    path: 'program/:id',
    name: 'patients_program_details',
    component: ProgramIndexView,
  },
  {
    path: 'program/:id/current',
    name: 'patients_program_current_level',
    component: ProgramCurrentLevelView,
  },
  {
    path: 'program/:id/rating',
    name: 'patients_program_rating',
    component: ProgramRatingView,
  },
  {
    path: 'challenge/:id/achievement',
    name: 'patients_challenge_achievement',
    component: ChallengeAchievementView,
  },
  {
    path: 'advice',
    name: 'patients_advice',
    component: AdviceView,
  },
  {
    path: 'help',
    name: 'patients_help',
    component: HelpView,
  },
  {
    path: 'achievement',
    name: 'patients_achievement',
    component: AchievementView,
  },
  {
    path: 'profile',
    name: 'patients_profile_index',
    component: ProfileIndexView,
  },
  {
    path: 'profile/update',
    name: 'patients_profile_update',
    component: ProfileFormView,
  },
  {
    path: '/patients:pathMatch(.*)*',
    redirect: 'patients/programs',
  },
]
