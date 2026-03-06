<template>
  <div class="Breadcrumb">
    <h1>{{ currentPage }}</h1>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const routeName = computed(() => route.name || '')

const currentPage = computed(
  () =>
    ({
      professional_patients: 'Pacientes',
      professional_patients_form: 'Paciente',
      professional_patients_tracking: 'Seguimiento de paciente',
      professional_exercises: 'Ejercicios',
      professional_exercises_form: 'Ejercicio',
      professional_programs: 'Programas',
      professional_programs_form: 'Programa',
      professional_advices: 'Consejos',
      professional_hospital: 'Hospitales',
      professional_hospital_form: 'Hospital',
      professional_list: 'Profesionales',
      professional_list_form: 'Profesional',
    })[routeName.value] || ''
)
</script>

<style lang="scss" scoped>
.Breadcrumb {
  display: flex;
  align-items: center;
  height: 4rem;
  padding: 1rem;
  color: $color-neutral-lightest;
  background-color: $color-tertiary-light;
  user-select: none;

  h1 {
    font-size: 1.3rem;
  }

  @media (max-width: $md + 'px') {
    padding: 1rem 4rem;
  }
}
</style>
