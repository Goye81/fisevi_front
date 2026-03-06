<template>
  <div class="PatientsView">
    <Header :image-url="'@/assets/images/avatars/01.svg'" />

    <div
      class="PatientsBody"
      @click="closeMenu"
    >
      <PatientsBreadcrumb />
      <RouterView />
    </div>
    <PatientsFooter />
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/patients/Header.vue'
import { onMounted } from 'vue'
import { usePatientsStore } from '@/stores/patientsStore'
import { useAuthStore } from '@/stores/authStore'
import { goToRoute } from '@/composables/utils'
import PatientsBreadcrumb from '@/components/patients/PatientsBreadcrumb.vue'
import PatientsFooter from '@/components/patients/PatientsFooter.vue'
const authStore = useAuthStore()
const store = usePatientsStore()

onMounted(() => {
  if (!authStore.isAuthenticated) goToRoute('main_login')
  else if (!authStore.isAdmin && !authStore.isProfessional && !authStore.isPatient) authStore.logout()
  else if (authStore.isProfessional) goToRoute('professional_patients')

  closeMenu()
})

const closeMenu = () => {
  store.setSharedData('isMenuProfileOpen', false)
}
</script>

<style lang="scss" scoped>
.PatientsView {
  display: grid;
  grid-template-rows: 1fr auto;
  padding-top: calc(4rem - 1px);
  .PatientsBody {
    min-height: calc(100vh - 8rem);
  }
}
</style>
