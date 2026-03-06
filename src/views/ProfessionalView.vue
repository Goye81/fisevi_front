<template>
  <div class="ProfessionalView">
    <SideMenu />
    <div
      class="professionalContent"
      @click="closeMenu"
    >
      <Breadcrumb />
      <RouterView
        :key="routeKey"
        class="contentView"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import router from '@/router'
import SideMenu from '@/components/professionals/SideMenu.vue'
import Breadcrumb from '@/components/professionals/Breadcrumb.vue'
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { goToRoute } from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
const authStore = useAuthStore()
const store = useProfessionalStore()

const routeKey = computed(() => {
  const { name, params } = router.currentRoute.value
  return `${name}${params?.id || ''}`
})

onMounted(() => {
  if (!authStore.isAuthenticated) goToRoute('main_login')
  else if (!authStore.isAdmin && !authStore.isProfessional && !authStore.isPatient) authStore.logout()
  else if (authStore.isPatient) goToRoute('patients_program_list')

  const { name } = router.currentRoute.value
  if (
    ['professional_hospital', 'professional_list'].findIndex((word) => `${name}`.search(word) > -1) > -1 &&
    !authStore.isAdmin
  )
    goToRoute('professional_patients')
})

const closeMenu = () => {
  store.setSharedData('isMenuOpen', false)
}
</script>

<style lang="scss" scoped>
.ProfessionalView {
  height: 100%;
  .professionalContent {
    display: grid;
    grid-template-rows: 4rem auto;
    padding: 0 0 0 250px;
    height: 100%;
    .contentView {
      background-color: $color-neutral-lighter;
      overflow: hidden auto;
      height: calc(100vh - 4rem - 1px);
    }

    @media (max-width: $md + 'px') {
      padding: 0;
    }
  }
}
</style>
