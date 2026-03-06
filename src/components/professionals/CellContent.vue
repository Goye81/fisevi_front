<template>
  <div class="CellContent">
    <span
      v-if="props.type === 'booleanBadge'"
      :class="{ active: props.badgeValue }"
      class="booleanBadge"
    >
      {{ yesOrNo }}
    </span>
    <span
      v-else-if="props.type === 'link'"
      class="link"
      @click="emit('click')"
      >{{ props.value }}</span
    >
    <img
      v-else-if="props.type === 'image'"
      :src="urlImage"
      alt=" "
    />
    <ProgressChart
      v-else-if="props.type === 'progress'"
      v-show="props.value > 0"
      type="success"
      :max-value="props.maxValue"
      :items="[{ label: props.value, value: props.value }]"
    />
    <span
      v-else
      class="text"
      >{{ props.value }}</span
    >
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ProgressChart from '@/components/professionals/ProgressChart.vue'
import { blobToUrl } from '@/composables/utils'

const props = defineProps({
  type: {
    type: String,
    default: 'text',
  },
  value: {
    type: [String, Object, Object as Blob, Number],
    default: '',
  },
  badgeValue: {
    type: Boolean,
    default: false,
  },
  maxValue: {
    type: Number,
    default: 100,
  },
})

const yesOrNo = computed(() => (props.badgeValue ? 'Sí' : 'No'))
const urlImage = computed(() => (typeof props.value === 'object' ? blobToUrl(props.value) : props.value))
const emit = defineEmits(['click'])
</script>

<style lang="scss" scoped>
.CellContent {
  .link {
    color: $color-primary;
    text-decoration: underline;
    cursor: pointer;
    user-select: none;
  }

  .text {
    color: $color-neutral-darker;
  }

  img {
    position: relative;
    width: 5.3rem;
    height: 3rem;
    border-radius: 3px;
    aspect-ratio: 1;
    object-position: center;
    object-fit: cover;
    margin: -0.5rem auto -0.9rem;
    background-color: $color-neutral-mid;
  }

  .booleanBadge {
    background-color: $color-neutral-light;
    padding: 0.5rem 1rem;
    border-radius: 1rem;
    user-select: none;

    &.active {
      background-color: $color-primary;
      color: $color-neutral-lightest;
    }
  }

  :deep(.ProgressChart) {
    &.horizontal {
      min-width: 71px;
    }
    .valueAvg {
      display: none;
    }

    .progressItem {
      width: 100%;
      grid-template-columns: auto 2rem;
      gap: 0;

      .progress-container {
        order: -1;
      }
    }
  }
}
</style>
