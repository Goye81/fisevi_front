<template>
  <ul
    v-show="generateChips.length > 1"
    class="TablePagination"
  >
    <li v-if="generateChips.length">
      <a
        class="chip prev"
        @click="prevPage"
      >
        <icon icon="fa-solid fa-angle-left" />
      </a>
    </li>

    <li
      v-for="(chip, index) in generateChips"
      v-show="chip.visible"
      :key="'pagination-chip' + index"
      :class="['chip', { active: currentPage === chip.number }]"
    >
      <a @click="currentPage = chip.number">{{ chip.number }}</a>
    </li>

    <li v-if="generateChips.length">
      <a
        class="chip next"
        @click="nextPage"
      >
        <icon icon="fa-solid fa-angle-right" />
      </a>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed, Ref, ref, watch } from 'vue'
const emit = defineEmits(['current-page', 'items-page'])

const props = defineProps({
  items: {
    type: Array,
    default: undefined,
  },
  totalItems: {
    type: Number,
    default: 1,
  },
  pageSize: {
    type: Number,
    default: 10,
  },
  propCurrentPage: {
    type: Number,
    default: 1,
  },
})
const currentPage: Ref<number> = ref(props.propCurrentPage || 1)
const total = computed(() => props.totalItems)
const itemsPaginated = computed(() => {
  if (!props.items?.length) return []
  const start = (currentPage.value - 1) * props.pageSize
  const end = start + props.pageSize
  return (props.items || []).slice(start, end)
})
const totalPages = computed(() => {
  if (props.pageSize > 0) {
    const total = props.items ? props.items.length : props.totalItems
    return Math.ceil(total / props.pageSize)
  }
  return 0
})
const generateChips = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const pages = new Array(total).fill({}).map((page, index) => {
    const number = index + 1
    let visible = false
    if (current <= 4 && number <= 5) {
      visible = true
    } else if (current > 4) {
      const min = Math.min(current - 2, total - 4)
      const max = current + 2
      visible = number >= min && number <= max
    }
    return { number, visible }
  })
  if (pages.length > 0) {
    pages[0].visible = true
    pages[pages.length - 1].visible = true
  }
  return pages
})
watch(currentPage, () => emit('current-page', currentPage))
watch(itemsPaginated, () => emit('items-page', itemsPaginated.value))
watch(total, () => (currentPage.value = Math.min(currentPage.value, totalPages.value)))
const prevPage = () => (currentPage.value = Math.max(currentPage.value - 1, 1))
const nextPage = () => (currentPage.value = Math.min(currentPage.value + 1, totalPages.value))
</script>

<style lang="scss" scoped>
.TablePagination {
  display: flex;
  flex-flow: row nowrap;
  justify-content: center;
  list-style: none;
  margin: 1rem 0;
  gap: 2px;
  user-select: none;

  li a {
    padding: 0.4rem 0.8rem 0.3rem;
    font-size: 1rem;
  }

  .chip {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    font-size: 0.8rem;
    height: 100%;
    text-decoration: none;
    color: $color-neutral-dark;

    &:not(&.prev, &.next, &.active) {
      border: 1px solid $color-neutral-mid-darker;
    }

    &.active {
      border: 1px solid $color-primary;
      color: $color-primary;
    }

    &:not(.active):hover {
      background: $color-primary-light;
      border-color: $color-primary !important;
      color: $color-neutral-lightest;
    }
  }
}
</style>
