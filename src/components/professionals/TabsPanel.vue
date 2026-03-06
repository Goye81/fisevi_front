<template>
  <ul class="TabsPanel">
    <li
      v-for="(tab, index) in tabs"
      v-show="tab.length"
      :key="name + '_tab_' + index"
      class="tab"
      :class="{ active: activeTab === index }"
      @click="setActiveTab(index)"
    >
      {{ tab }}
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
const emit = defineEmits(['current-tab'])

const props = defineProps({
  tabs: {
    type: Array,
    default: () => [],
  },
  current: {
    type: Number,
    default: 0,
  },
  name: {
    type: String,
    default: 'tab',
  },
  defaultActive: {
    type: String,
    default: undefined,
  },
})

const activeTab = ref(props.current ?? 0)
const defaultActive = computed(() => props.defaultActive)

watch(activeTab, () => emit('current-tab', activeTab))
watch(defaultActive, () => {
  const index = props.tabs?.findIndex((tab) => tab === props.defaultActive)
  if (index > -1) activeTab.value = index
})
const setActiveTab = (value: number) => (activeTab.value = value)
</script>

<style lang="scss" scoped>
.TabsPanel {
  display: flex;
  width: 100%;
  list-style: none;
  gap: 0.5rem;
  overflow: auto;
  user-select: none;
  margin: 1rem 0 0;
  padding: 0 2rem;

  .tab {
    white-space: nowrap;
    background-color: $color-neutral-lightest;
    color: $color-neutral-dark;
    padding: 0.8rem 1.2rem;
    border-radius: 0.3rem 0.3rem 0 0;
    cursor: pointer;

    &:not(&.active) {
      opacity: 0.45;
    }
  }
}
</style>
