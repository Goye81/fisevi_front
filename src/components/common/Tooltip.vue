<template>
  <div
    class="Tooltip"
    :class="{ 'tooltip-left': isTooltipLeft }"
  >
    <icon
      class="icon"
      icon="fa-circle-question"
    />
    <div
      ref="tooltip"
      class="tooltip-message"
    >
      <span class="text">{{ message }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watchEffect, nextTick, onMounted, onUnmounted } from 'vue'

defineProps({
  message: {
    type: String,
    required: true,
  },
})

const tooltip = ref<HTMLElement | null>(null)
const isTooltipLeft = ref(false)

const resizeTooltip = () => {
  if (tooltip.value && !isTooltipLeft.value) {
    const display = `${tooltip.value.style.display}`
    tooltip.value.style.display = 'initial'
    const rect = tooltip.value.getBoundingClientRect()
    if (rect.width > window.innerWidth) {
      tooltip.value.style.width = window.innerWidth - 100 + 'px'
    }
    isTooltipLeft.value = rect.right > window.innerWidth
    tooltip.value.style.display = display
  }
}

watchEffect(() => {
  nextTick(() => {
    resizeTooltip()
  })
})

onMounted(() => {
  window.addEventListener('resize', resizeTooltip)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeTooltip)
})
</script>

<style lang="scss" scoped>
.Tooltip {
  position: relative;
  display: inline-block;

  .icon {
    color: $color-primary;
    font-size: 1.5rem;
    margin-right: 0.5rem;
    cursor: pointer;

    &:hover + .tooltip-message {
      display: initial;
    }
  }

  .tooltip-message {
    color: $color-primary-darker;
    text-align: center;
    margin: auto 0;
    padding: 1rem;
    border-radius: 3px;
    max-width: 400px;
    width: max-content;
    // text-wrap: balance;
    top: 50%;
    left: calc(100% + 5px);
    transform: translateY(-50%);
    display: none;
    transition: opacity 1s;
    font-size: 0.95rem;
    font-weight: normal;

    position: absolute;
    z-index: 1;
    background: $color-primary-lighter;
    box-shadow: 0 3px 6px hsla(0, 0%, 0%, 0.1);

    .text::after {
      content: ' ';
      position: absolute;
      top: 0;
      bottom: 0;
      left: -16px;
      height: 8px;
      margin: auto 0;
      border-width: 8px;
      border-style: solid;
      border-color: transparent $color-primary-lighter transparent transparent;
      filter: drop-shadow(-3px 3px 3px hsla(0, 0%, 0%, 0.1));
    }
  }

  &.tooltip-left .tooltip-message {
    right: calc(100% + 15px);
    left: unset;

    .text::after {
      left: unset;
      right: -16px;
      border-color: transparent transparent transparent $color-primary-lighter;
      filter: drop-shadow(3px 3px 3px hsla(0, 0%, 0%, 0.1));
    }
  }
}
</style>
