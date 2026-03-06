<template>
  <div
    v-show="item.title.length"
    class="PatientBreadcrumb"
  >
    <h1><icon :icon="item.icon" /> {{ item.title }}</h1>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed, ref } from 'vue'

const route = useRoute()

const routeName = computed(() => route.name || '')

const breadcrumbList = ref({
  patients_program_list: { title: 'Programas', icon: 'fa-solid fa-person-running' },
  patients_achievement: { title: 'Mis logros', icon: 'fa-solid fa-shield' },
  patients_profile_index: { title: 'Mi perfil', icon: 'fa-solid fa-user' },
})

const item = computed(() => breadcrumbList.value[routeName.value] || { title: '', icon: '' })
</script>

<style lang="scss" scoped>
.PatientBreadcrumb {
  @include bodyWidth;
  padding: $font-spacing-xl $spacing-xl;
  color: $color-primary;

  h1 {
    margin: 0;
    font-weight: 700;
    line-height: normal;
  }

  @media (max-width: $md + 'px') {
    padding: 2rem 1rem;
  }
}
</style>
