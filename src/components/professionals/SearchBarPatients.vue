<template>
  <div class="SearchBarPatients">
    <icon
      v-show="showIcon"
      icon="fa-solid fa-magnifying-glass"
    />
    <div class="searchInput">
      <input
        :value="search"
        placeholder="Nombre, apellidos, email, ID, hospital…"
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
    <div
      v-if="programValue.length"
      class="InputReadOnly"
    >
      <span>{{ programValue }}</span>
      <icon
        class="icon"
        icon="trash"
        @click="emitRemoveProgram"
      />
    </div>
    <input
      v-else
      class="programInput"
      :class="{ disabled: search.length }"
      placeholder="Nombre de programa"
      @click="emitProgram"
    />
    <SimpleButton @click="emitSearch">Buscar</SimpleButton>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, Ref, watch } from 'vue'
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
  programValue: {
    type: String,
    default: '',
  },
  persistKey: {
    type: String,
    default: '',
  },
})
const emit = defineEmits(['search', 'program', 'remove-program'])
const search: Ref<string | number> = ref('')

const cleanSearch = () => {
  search.value = ''
  emitSearch()
}
const emitSearch = () => {
  emit('search', search.value)
  emit('remove-program')
}
const emitProgram = () => emit('program')
const emitRemoveProgram = () => emit('remove-program')

const programValue = computed(() => props.programValue)

watch(programValue, () => {
  if (programValue.value?.length) {
    search.value = ''
    emit('search', search.value)
  }
})

onMounted(() => {
  if (props.persistKey?.length) {
    const filters = JSON.parse(localStorage.getItem(props.persistKey) || '{"searchText":""}')
    search.value = filters.searchText
  }
})
</script>

<style lang="scss" scoped>
.SearchBarPatients {
  display: flex;
  align-items: center;
  gap: 1rem;
  user-select: none;

  input,
  .InputReadOnly,
  button {
    border-radius: 2rem;
    border: none;
    font-size: $font-size-m;
  }

  input,
  .InputReadOnly {
    padding: 0.5rem 1rem;
    width: clamp(100px, 100%, 370px);
    background-color: $color-neutral-lightest;
    &[disabled] {
      background-color: $color-neutral-light;
      cursor: initial;
    }
  }

  .InputReadOnly {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;

    span {
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }
  }

  .icon {
    color: $color-danger;
    cursor: pointer;
  }

  .searchInput {
    position: relative;
    width: clamp(100px, 100%, 370px);

    input {
      padding-right: 3rem;
    }

    .icon {
      position: absolute;
      right: 1rem;
      top: 0.65rem;
    }
  }

  .programInput {
    cursor: pointer;
  }

  button {
    padding: 0.5rem 2rem;
    cursor: pointer;
    background-color: $color-primary;
    color: $color-neutral-lightest;
  }
}
</style>
