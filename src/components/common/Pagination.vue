<template>
  <div class="Pagination">
    <button
      :class="{ disabled: currentPage === FIRST_PAGE }"
      @click="prevPage"
    >
      <icon
        icon="chevron-left"
        size="xs"
      />
    </button>

    <span>
      {{ currentPage }} <b>{{ `/ ${pages}` }}</b>
    </span>

    <button
      :class="{ disabled: currentPage === pages }"
      @click="nextPage"
    >
      <icon
        icon="chevron-right"
        size="xs"
      />
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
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

const FIRST_PAGE = 1

const emit = defineEmits(['change-page'])

const nextPage = () => {
  const nextIndex = props.currentPage + 1
  if (nextIndex > props.pages) return

  changePage(nextIndex)
}

const prevPage = () => {
  const prevIndex = props.currentPage - 1
  if (prevIndex < FIRST_PAGE) return

  changePage(prevIndex)
}

const changePage = (index: number) => {
  emit('change-page', index)
}
</script>

<style scoped lang="scss">
.Pagination {
  // border-top: 1px solid $color-neutral-light;
  display: flex;
  padding: $spacing-s $spacing-m;
  gap: $spacing-s;
  justify-content: flex-end;
  align-items: center;
  font-size: $font-size-s;

  button {
    all: unset;
    border: 1px solid transparent;
    padding: $spacing-2xs;
    background-color: $color-neutral-lightest;
    border-radius: 50px;
    transition: all 0.2s ease-in-out;
    height: 15px;
    width: 15px;
    display: grid;
    place-content: center;

    &:hover {
      border-color: $color-primary-light;
      background-color: $color-primary-light;
      cursor: pointer;
    }

    &.disabled {
      opacity: 0.5;
      pointer-events: none;
      // color: $color-neutral-darkest);
    }
  }

  span {
    letter-spacing: 2px;
  }
}
</style>
