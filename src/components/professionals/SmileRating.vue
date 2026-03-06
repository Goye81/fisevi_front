<template>
  <div
    class="SmileRating"
    :class="'range' + innerValue"
  >
    <label :for="idInput">{{ label }}</label>
    <input
      :id="idInput"
      v-model="innerValue"
      type="range"
      min="1"
      max="5"
      step="1"
      :style="{ background: gradient }"
    />
    <p class="rangeDesc">{{ description[innerValue] }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  name: { type: String, default: '' },
  label: { type: String, default: '' },
  modelValue: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
})

const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', parseInt(value))
  },
})

const idInput = computed(() => `SimpleTextArea_${props.name}`)
const gradient = computed(() => {
  const value = ((innerValue.value - 1) * 100) / 4
  return `linear-gradient(to right, #32bdbb 0%, #32bdbb ${value}%, #fff ${value}%, #fff 100%)`
})
const description = ref([
  '',
  'Me disgusta mucho',
  'Me disgusta',
  'Ni me gusta ni me disgusta',
  'Me gusta',
  'Me gusta mucho',
])
</script>

<style lang="scss" scoped>
.SmileRating {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    border-radius: 0.5rem;
    cursor: pointer;
    width: 100%;

    &::-webkit-slider-runnable-track {
      @include rangeTrack;
    }

    &::-moz-range-track {
      @include rangeTrack;
    }

    &::-webkit-slider-thumb {
      @include rangeThumb;
      -webkit-appearance: none;
      appearance: none;
      margin: -0.5rem 0 0;
    }

    &::-moz-range-thumb {
      @include rangeThumb;
    }
  }

  .rangeDesc {
    font-size: 1.5rem;
    margin: 0.5rem 0 0;
  }

  &.range1 {
    input[type='range'] {
      &::-webkit-slider-thumb {
        background-image: url('@/assets/images/ratingEmojis/1.svg');
      }
      &::-moz-range-thumb {
        background-image: url('@/assets/images/ratingEmojis/1.svg');
      }
    }
    .rangeDesc {
      color: #ef9a9a;
    }
  }

  &.range2 {
    input[type='range'] {
      &::-webkit-slider-thumb {
        background-image: url('@/assets/images/ratingEmojis/2.svg');
      }
      &::-moz-range-thumb {
        background-image: url('@/assets/images/ratingEmojis/2.svg');
      }
    }
    .rangeDesc {
      color: #ffa726;
    }
  }

  &.range3 {
    input[type='range'] {
      &::-webkit-slider-thumb {
        background-image: url('@/assets/images/ratingEmojis/3.svg');
      }
      &::-moz-range-thumb {
        background-image: url('@/assets/images/ratingEmojis/3.svg');
      }
    }
    .rangeDesc {
      color: #fbc02d;
    }
  }

  &.range4 {
    input[type='range'] {
      &::-webkit-slider-thumb {
        background-image: url('@/assets/images/ratingEmojis/4.svg');
      }
      &::-moz-range-thumb {
        background-image: url('@/assets/images/ratingEmojis/4.svg');
      }
    }
    .rangeDesc {
      color: #c0ca33;
    }
  }

  &.range5 {
    input[type='range'] {
      &::-webkit-slider-thumb {
        background-image: url('@/assets/images/ratingEmojis/5.svg');
      }
      &::-moz-range-thumb {
        background-image: url('@/assets/images/ratingEmojis/5.svg');
      }
    }
    .rangeDesc {
      color: #81c784;
    }
  }
}
</style>
