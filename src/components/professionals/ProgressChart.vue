<template>
  <div
    class="ProgressChart"
    :class="orientation"
  >
    <div
      v-for="(item, index) in innerItems"
      :key="'progress_' + name + index"
      class="progressItem"
      :class="{ rightLabel: currentValueAsLabel }"
    >
      <span class="label">{{ item.label }}</span>
      <div
        class="progress-container"
        :class="type"
      >
        <div
          v-show="item.value > 0"
          class="progress-bar"
          :style="{ width: item.valueAvg, height: item.valueAvg }"
        >
          <span class="valueAvg">{{ showAvgValue ? item.valueAvg : item.value }}</span>
        </div>
      </div>
      <span
        v-if="currentValueAsLabel"
        class="rightLabel"
        >{{ showAvgValue ? item.valueAvg : item.value }}</span
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { roundNumber } from '@/composables/utils'

const props = defineProps({
  name: { type: String, default: '' },
  type: {
    type: String,
    default: 'warning',
    validator: (value: string) => ['warning', 'success'].includes(value),
  },
  items: { type: Array, default: () => [] },
  orientation: {
    type: String,
    default: 'horizontal',
    validator: (value: string) => ['vertical', 'horizontal'].includes(value),
  },
  showAvgValue: { type: Boolean, default: true },
  maxValue: { type: Number, default: 100 },
  currentValueAsLabel: { type: Boolean, default: false },
})

const innerItems = computed(() =>
  (props.items || []).map((item) => ({
    ...item,
    valueAvg: `${roundNumber(getValue(item.value), 0)}%`,
  }))
)

const getValue = (value) => (value * 100) / props.maxValue
</script>

<style lang="scss" scoped>
.ProgressChart {
  display: flex;
  justify-content: space-between;
  gap: 1rem;

  .progressItem {
    text-align: center;
    gap: 1rem;
  }

  .progress-container {
    display: flex;
    position: relative;
    align-items: flex-end;
    border-radius: 1.5rem;

    .progress-bar {
      display: grid;
      place-items: center;
      color: $color-neutral-lightest;
      border-radius: 1.5rem;
    }

    &.warning {
      background-color: $color-warning-light;
      .progress-bar {
        background-color: $color-warning;
      }
    }

    &.success {
      background-color: $color-neutral-mid;
      .progress-bar {
        background-color: $color-primary;
      }
    }
  }

  &.vertical {
    height: 250px;
    .progressItem {
      display: flex;
      flex-direction: column-reverse;
    }

    .progress-container {
      width: 1.5rem;
      height: 100%;
      cursor: pointer;

      .progress-bar {
        width: 100% !important;

        span {
          display: none;
          position: absolute;
          color: $color-warning;
          top: -1.5rem;
          font-size: 0.8rem;
        }
      }

      &:hover {
        .progress-bar span {
          display: block;
        }
      }
    }
  }

  &.horizontal {
    flex-wrap: wrap;
    gap: 1.5rem;

    .progressItem {
      display: grid;
      grid-template-columns: 3rem auto;
      align-items: center;
      width: 100%;
      gap: 2rem;

      &.rightLabel {
        grid-template-columns: 3rem auto 3rem;
        gap: 1rem;
      }
    }

    .progress-container {
      height: 1rem;
      width: 100%;

      .progress-bar {
        height: 100% !important;

        span {
          position: absolute;
          color: $color-primary;
          inset: -1rem 0 auto auto;
          font-size: 0.8rem;
        }
      }
    }
  }
}
</style>
