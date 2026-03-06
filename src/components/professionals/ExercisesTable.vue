<template>
  <div class="ExercisesTable">
    <table>
      <thead>
        <tr>
          <th>
            <ArrowsToSort
              :current="currentSort === 'name'"
              @change-state="sortBy('name', $event)"
              >Nombre</ArrowsToSort
            >
          </th>
          <th>Miniatura</th>
          <th>
            <ArrowsToSort
              :current="currentSort === 'programs'"
              @change-state="sortBy('programs', $event)"
              >Programas</ArrowsToSort
            >
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="exercise in exercises"
          :key="exercise.id"
        >
          <td>
            <button
              class="link"
              @click="emit('open-exercise', exercise.id)"
            >
              {{ exercise.name }}
            </button>
          </td>

          <td>
            <img
              :src="exercise.thumbnail"
              alt="exercise thumbnail"
            />
          </td>

          <td>
            {{ exercise.programs }}
          </td>
        </tr>

        <tr v-if="!exercises || exercises.length === 0">
          <td
            class="empty-row"
            colspan="3"
          >
            No hay datos disponibles
          </td>
        </tr>
      </tbody>
    </table>
    <TablePagination
      :page-size="5"
      :total-items="pages"
      @current-page="emit('change-page', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import ArrowsToSort from '@/components/common/ArrowsToSort.vue'
import TablePagination from '@/components/professionals/TablePagination.vue'
import { ref } from 'vue'

defineProps({
  exercises: {
    type: Array,
    required: true,
  },

  pages: {
    type: Number,
    default: 1,
  },

  currentPage: {
    type: Number,
    default: 1,
    validator: (value: number) => value > 0,
  },
})

const currentSort = ref('name')

const emit = defineEmits(['sort', 'open-exercise', 'change-page'])

const sortBy = (sortBy, sortType) => {
  currentSort.value = sortBy
  emit('sort', { sortBy, sortType })
}
</script>

<style scoped lang="scss">
.ExercisesTable {
  img {
    width: 5.3rem;
    height: 3rem;
    border-radius: 3px;
    object-fit: cover;
    object-position: center;
  }
  table {
    border-collapse: collapse;
    th {
      color: $color-neutral-mid-darker;
    }
    td {
      padding: 0.4rem 1rem 0;
    }
  }
}
</style>
