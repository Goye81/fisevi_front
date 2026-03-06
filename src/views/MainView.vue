<template>
  <div
    v-if="key.length"
    class="MainView"
  >
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { goToRoute } from '@/composables/utils'
import { useRoute } from 'vue-router'
const authStore = useAuthStore()
const key = ref('')

onMounted(() => {
  key.value = ''
  if (authStore.isAuthenticated) {
    if (useRoute().name === 'main_profile' || useRoute().name === 'main_resetPassword') {
      key.value = 'main'
      return
    }
    key.value = authStore.isPatient ? 'patients_program_list' : 'professional_patients'
    goToRoute(key.value)
  } else key.value = 'main'
})
</script>

<style lang="scss" scoped></style>
