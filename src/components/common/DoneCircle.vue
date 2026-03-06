<template>
  <div
    ref="root"
    class="DoneCircle"
  >
    <canvas
      :width="canvasSize.width"
      :height="canvasSize.height"
    />

    <div
      class="circle"
      :class="{ active: isActive }"
    >
      <icon
        class="icon"
        :icon="isActive ? 'fa-solid fa-person-running' : 'fa-solid fa-person-circle-check'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, ref, onMounted } from 'vue'
import Program, { STATUS } from '@/models/patient/Program'

const STARTING_POINT = 4.72
const ARC_SIZE = 5
let counter: any
let diff: any
let currentValue: any

const canvasSize = reactive({
  width: 70,
  height: 70,
})
const root = ref()

const props = defineProps({
  status: {
    type: Number,
    default: 0,
    validator: (value: number) => {
      return Object.values(STATUS).includes(value)
    },
  },

  value: {
    type: Number,
    default: 0,
  },
})

const isActive = computed(() => {
  return Program.getActiveStatus().includes(props.status)
})

// const isComplete = computed(() => {
//   return STATUS.COMPLETED === props.status
// })

// const isComplete = computed(() => {
//   return Program.getActiveStatus().includes(props.status)
// })

const fillCounter = () => {
  let barColor = '#32bdbb'
  currentValue = props.value

  if (!isActive.value) {
    currentValue = 100
    barColor = '#BCAAA4'
  }

  diff = (currentValue / 100) * Math.PI * 2 * 10

  const { width, height } = counter.canvas
  counter.clearRect(0, 0, width, height)

  counter.lineWidth = ARC_SIZE
  counter.beginPath()
  counter.strokeStyle = '#ced4da'
  let center = root.value.clientHeight / 2
  center = center < ARC_SIZE ? ARC_SIZE : center
  counter.arc(center, center, center - ARC_SIZE, STARTING_POINT, Math.PI * 2 + STARTING_POINT)
  counter.stroke()

  counter.beginPath()
  counter.strokeStyle = barColor
  counter.arc(center, center, center - ARC_SIZE, STARTING_POINT, diff / 10 + STARTING_POINT)

  counter.stroke()
}

onMounted(() => {
  counter = root.value.querySelector('canvas').getContext('2d')
  fillCounter()
})
</script>

<style lang="scss" scoped>
.DoneCircle {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  position: relative;
  z-index: 0;
  transition: all 0.3s ease;

  canvas {
    width: auto;
  }

  .circle {
    position: absolute;
    z-index: 0;

    &.active {
      color: $color-primary;
    }

    &:not(.active) {
      color: $color-secondary;
    }
  }
}
</style>
