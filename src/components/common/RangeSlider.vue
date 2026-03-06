<template>
  <div
    class="RangeSlider"
    :class="{ empty: isEmpty }"
  >
    <span
      class="value"
      :style="{ left: valueLeftPosition }"
      @click="setValue(DEFAULT_VALUE)"
    >
      {{ innerValue ?? '?' }}
    </span>

    <input
      type="range"
      :min="min"
      :max="max"
      :value="innerValue ?? DEFAULT_VALUE"
      class="slider"
      v-bind="$attrs"
      :style="{
        background: background,
      }"
      @input="input"
    />
  </div>
</template>

<script setup lang="ts">
const SLIDER_SIZE = 30
const SLIDER_BORDER = 2
const DEFAULT_VALUE = 5

const props = defineProps({
  value: {
    type: Number,
    default: null,
    validator: (value: number) => null || (value >= 0 && value <= 10),
  },
  min: {
    type: Number,
    default: 1,
  },
  max: {
    type: Number,
    default: 10,
  },
})

import { ref, computed } from 'vue'

const emit = defineEmits(['update:value'])
const innerValue = ref(props.value)

const isEmpty = computed(() => innerValue.value === null)

const background = computed(() => {
  const color1 = isEmpty.value ? 'hsl(210, 11%, 71%)' : 'var(--color-primary)'
  const color2 = '#E5E5E5'
  const percentage = valueLeftPosition.value

  return `linear-gradient(to right, ${color1} 0%, ${color1} ${percentage}, ${color2} ${percentage}, ${color2} 100%)`
})

const valueLeftPosition = computed(() => {
  const value = innerValue.value ?? DEFAULT_VALUE
  const ratio = (value - props.min) / (props.max - props.min)
  const size = ratio * (SLIDER_SIZE - SLIDER_BORDER * 2)
  const percentage = ratio * 100

  return `calc(${percentage}% - ${size}px)`
})

const input = (event: Event) => {
  const target = event.target as HTMLInputElement
  setValue(Number(target.value))
}

const setValue = (value: number) => {
  innerValue.value = value
  emit('update:value', value)
}
</script>

<style scoped lang="scss">
.RangeSlider {
  position: relative;

  &.empty {
    .value {
      border-color: $color-neutral-mid-dark;
      color: $color-neutral-mid-darker;
      z-index: 2;
    }
  }

  .complete-side {
    position: absolute;
    background: $color-primary;
    left: 0;
    top: 0;
    bottom: 0;
  }
  .value {
    position: absolute;
    top: calc(50% - 17px);
    cursor: pointer;
    user-select: none;
    font-size: $font-size-m;
    background: #fff;
    border: 3px solid $color-primary;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: grid;
    place-items: center;
    line-height: 1;
    font-weight: bold;
  }

  .slider {
    -webkit-appearance: none;
    width: 100%;
    height: 15px;
    border-radius: 50px;
    background: $color-neutral-light;
    outline: none;
    box-shadow: $shadow-xs;

    -webkit-transition: 0.2s;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
    }

    &::-webkit-slider-thumb {
      position: relative;
      -webkit-appearance: none;
      appearance: none;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: transparent;
      z-index: 1;
      cursor: pointer;
      // border: 2px solid red;
    }

    &::-moz-range-thumb {
      width: 25px;
      height: 25px;
      border-radius: 50%;
      background: transparent;
      z-index: 1;
      cursor: pointer;
    }
  }
}
</style>
