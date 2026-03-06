<template>
  <div class="SearchBar">
    <icon
      v-show="showIcon"
      icon="fa-solid fa-magnifying-glass"
    />
    <div class="searchInput">
      <input
        :value="search"
        :placeholder="props.placeholder"
        @input="search = $event.target.value"
        @keydown.enter="emitSearch"
      />
      <icon
        v-show="search.length"
        class="icon"
        icon="trash"
        @click="cleanSearch"
      />
    </div>
    <SimpleButton @click="emitSearch">Buscar</SimpleButton>
  </div>
</template>

<script setup lang="ts">
import { ref, Ref, onMounted } from 'vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  showIcon: {
    type: Boolean,
    default: true,
  },
  persistKey: {
    type: String,
    default: '',
  },
})
const emit = defineEmits(['search'])
const search: Ref<string | number> = ref('')

const cleanSearch = () => {
  search.value = ''
  emitSearch()
}
const emitSearch = () => emit('search', search.value)

onMounted(() => {
  if (props.persistKey?.length) {
    const filters = JSON.parse(localStorage.getItem(props.persistKey) || '{"searchText":""}')
    search.value = filters.searchText
  }
})
</script>

<style lang="scss" scoped>
.SearchBar {
  display: flex;
  align-items: center;
  gap: 1rem;
  user-select: none;

  input,
  button {
    border-radius: 2rem;
    border: none;
    font-size: $font-size-m;
  }

  input {
    padding: 0.5rem 1rem;
    width: clamp(100px, 100%, 500px);
  }

  .searchInput {
    position: relative;
    width: clamp(100px, 100%, 500px);

    input {
      padding-right: 3rem;
    }

    .icon {
      position: absolute;
      right: 1rem;
      top: 0.65rem;
      color: $color-danger;
      cursor: pointer;
    }
  }

  button {
    padding: 0.5rem 2rem;
    cursor: pointer;
    background-color: $color-primary;
    color: $color-neutral-lightest;
  }
}
</style>
