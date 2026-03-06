import PatientIndexView from '@/views/professionalViews/patients/IndexView.vue'
import PatientFormView from '@/views/professionalViews/patients/FormView.vue'
import PatientTrackingView from '@/views/professionalViews/patients/TrackingView.vue'
import ExcercisesIndexView from '@/views/professionalViews/exercises/IndexView.vue'
import ExcercisesFormView from '@/views/professionalViews/exercises/FormView.vue'
import ProgramsIndexView from '@/views/professionalViews/programs/IndexView.vue'
import ProgramsFormView from '@/views/professionalViews/programs/FormView.vue'
import AdvicesView from '@/views/professionalViews/AdvicesView.vue'
import HospitalIndexView from '@/views/professionalViews/hospital/IndexView.vue'
import HospitalFormView from '@/views/professionalViews/hospital/FormView.vue'
import ProfessionalIndexView from '@/views/professionalViews/professionals/IndexView.vue'
import ProfessionalFormView from '@/views/professionalViews/professionals/FormView.vue'

export const professionalChildRoutes = [
  {
    path: 'patients',
    name: 'professional_patients',
    component: PatientIndexView,
  },
  {
    path: 'patient/:id(\\d+)?',
    name: 'professional_patients_form',
    component: PatientFormView,
  },
  {
    path: 'patient/:patientId(\\d+)/tracking/:id(\\d+)',
    name: 'professional_patients_tracking',
    component: PatientTrackingView,
  },
  {
    path: 'exercises',
    name: 'professional_exercises',
    component: ExcercisesIndexView,
  },
  {
    path: 'exercise/:id(\\d+)?',
    name: 'professional_exercises_form',
    component: ExcercisesFormView,
  },
  {
    path: 'programs',
    name: 'professional_programs',
    component: ProgramsIndexView,
  },
  {
    path: 'program/:id(\\d+)?',
    name: 'professional_programs_form',
    component: ProgramsFormView,
  },
  {
    path: 'advices',
    name: 'professional_advices',
    component: AdvicesView,
  },
  {
    path: 'hospitals',
    name: 'professional_hospital',
    component: HospitalIndexView,
  },
  {
    path: 'hospital/:id(\\d+)?',
    name: 'professional_hospital_form',
    component: HospitalFormView,
  },
  {
    path: 'professionals',
    name: 'professional_list',
    component: ProfessionalIndexView,
  },
  {
    path: 'professional/:id(\\d+)?',
    name: 'professional_list_form',
    component: ProfessionalFormView,
  },
  {
    path: '/professional:pathMatch(.*)*',
    redirect: 'professionals/patients',
  },
]
