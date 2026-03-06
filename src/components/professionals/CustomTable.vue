<template>
  <div class="CustomTable">
    <h2 v-show="title.length">{{ title }}</h2>
    <table>
      <thead>
        <tr>
          <th
            v-for="(cell, index) in cellsInnerData"
            :key="`customTable_cell_${name}_${index}_${index}`"
            :class="cell.className"
            @click="sortData(index)"
          >
            {{ cell.header }}
            <template v-if="cell.allowSort && cell.currentSort">
              <icon
                v-show="!cell.sortAsc"
                icon="fa-solid fa-caret-down"
              />
              <icon
                v-show="cell.sortAsc"
                icon="fa-solid fa-caret-up"
              />
            </template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, dataIndex) in tableData"
          :key="'customTable_body_' + name + dataIndex"
        >
          <td
            v-for="(cell, index) in cellsInnerData"
            :key="`customTable_cell_${name}_${dataIndex}_${index}`"
            :class="cell.className"
          >
            <CellContent
              :type="cell.requiredKey && !row[cell.requiredKey] ? '' : cell.type"
              :value="cell.type !== 'booleanBadge' ? row[cell.key] : ''"
              :max-value="cell.maxValue"
              :badge-value="cell.type === 'booleanBadge' ? row[cell.key] : false"
              @click="() => handlingClick(row)"
            />
          </td>
        </tr>
        <tr v-show="!tableData.length">
          <td
            class="notFoundData"
            colspan="10"
          >
            No hay datos disponibles
          </td>
        </tr>
      </tbody>
    </table>
    <TablePagination
      :page-size="pageSize"
      :items="forceReloadData ? undefined : sortedData"
      :total-items="forceReloadData ? totalItems : undefined"
      @items-page="setPaginatedData"
      @current-page="emitCurrentPage"
    />
  </div>
</template>

<script setup lang="ts">
import CellContent from '@/components/professionals/CellContent.vue'
import { computed, onMounted, Ref, ref } from 'vue'
import { sortObjectArray } from '@/composables/utils'
import type { CellItem } from '@/types/professionalTypes'
import TablePagination from '@/components/professionals/TablePagination.vue'
const emit = defineEmits(['current-page', 'click', 'sort'])

const props = defineProps({
  name: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  cells: {
    type: Array,
    default: () => [],
  },
  data: {
    type: Array,
    default: () => [],
  },
  pageSize: {
    type: Number,
    default: 10,
  },
  forceReloadData: {
    type: Boolean,
    default: false,
  },
  totalItems: {
    type: Number,
    default: 1,
  },
})

const cellsInnerData: Ref<CellItem[]> = ref([])
const paginatedData: Ref<CellItem[]> = ref([])

onMounted(() => {
  cellsInnerData.value = [...(props.cells || [])]
})

const sortedData = computed(() => {
  if (props.forceReloadData) return props.data
  const cell = cellsInnerData.value.find((cell) => cell.currentSort)
  if (!cell) return []
  if (!cell.allowSort) return props.data || []

  return [...sortObjectArray(props.data || [], cell.key, cell.sortAsc)]
})

const tableData = computed(() => {
  return props.forceReloadData ? sortedData.value : paginatedData.value
})

const handlingClick = (item) => emit('click', item)

const setPaginatedData = (data) => (paginatedData.value = data)
const emitCurrentPage = (data) => {
  if (props.totalItems > 0) emit('current-page', data)
}

const sortData = (cellIndex) => {
  cellsInnerData.value.forEach((cell, index) => {
    if (cell.allowSort) {
      if (index === cellIndex && cell.currentSort) {
        cell.sortAsc = !cell.sortAsc
      } else {
        cell.sortAsc = true
        cell.currentSort = index === cellIndex
      }

      if (cell.currentSort) emit('sort', cellIndex)
    }
  })
}
</script>

<style lang="scss" scoped>
.CustomTable {
  width: 100%;
  max-width: 1400px;
  margin: auto;
  overflow-x: auto;

  h2 {
    margin: 0;
  }

  table {
    width: 100%;
    text-align: left;
    border-collapse: collapse;
    margin: 0.5rem auto 2rem;

    th,
    td {
      padding: 0.75rem 1rem;
      vertical-align: middle;
      border: solid $color-neutral-mid;
      border-width: 0 0 1px;

      &.notFoundData {
        text-align: center;
        color: $color-neutral;
      }
    }

    th {
      user-select: none;
      font-weight: normal;
      white-space: nowrap;
      color: $color-neutral-mid-darker;
    }

    .center {
      text-align: center;
    }
  }
}
</style>
