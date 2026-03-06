<template>
  <div class="HospitalsTable">
    <table>
      <thead>
        <tr>
          <th><ArrowsToSort @change-state="sortBy">Nombre</ArrowsToSort></th>
          <th>Provincia</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="hospital in hospitals"
          :key="hospital.id"
        >
          <td>
            <button
              class="link"
              @click="emit('open-hospital', hospital.id)"
            >
              {{ hospital.name }}
            </button>
          </td>

          <td>
            {{ hospital.province }}
          </td>
        </tr>
      </tbody>
    </table>

    <!-- TODO - ADD PAGINATION -->
  </div>
</template>

<script setup lang="ts">
import ArrowsToSort from '@/components/common/ArrowsToSort.vue'

defineProps({
  hospitals: {
    type: Array,

    required: true,
  },
})

const emit = defineEmits(['sort', 'open-hospital'])

const sortBy = (sortBy, sortType) => {
  emit('sort', { sortBy, sortType })
}
</script>

<style scoped lang="scss">
.ExercisesTable {
}
</style>
