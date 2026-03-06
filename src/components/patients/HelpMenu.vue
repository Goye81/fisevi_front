<template>
  <div
    class="HelpMenu"
    :class="{ active: modelValue }"
  >
    <ul>
      <li
        v-for="(section, sectionIndex) in help"
        :key="'helpMenu_' + sectionIndex"
      >
        <span @click="handlingOnClick([sectionIndex, -1])">{{ section.title }}</span>
        <ul>
          <li
            v-for="(item, subMenuIndex) in section.submenu"
            :key="'helpMenu_' + sectionIndex + '_item_' + subMenuIndex"
          >
            <span @click="handlingOnClick([sectionIndex, subMenuIndex])">
              {{ item.title }}
            </span>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['click', 'update:modelValue'])
import type { PropType } from 'vue'
import { computed } from 'vue'

interface SubMenu {
  title: string
  content: string
}

interface HelpItem {
  title: string
  submenu: Array<SubMenu>
}

const setMenuOpen = (isOpen = false) => {
  innerValue.value = isOpen
}

const handlingOnClick = (data) => {
  setMenuOpen(false)
  emit('click', data)
}

const props = defineProps({
  help: {
    type: Array as PropType<HelpItem[]>,
    default: undefined,
  },
  modelValue: { type: Boolean, default: false },
})
const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})
</script>

<style lang="scss" scoped>
.HelpMenu {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: 1rem 4rem 1rem 1rem;
  background-color: #181339;
  color: $color-tertiary-lighter;
  user-select: none;

  ul {
    display: flex;
    flex-direction: column;
    list-style: none;
    margin-top: 1rem;

    li {
      padding: 0.3rem 0;
      font-weight: bold;
      white-space: nowrap;

      span {
        &:hover {
          cursor: pointer;
          color: $color-neutral-lighter;
        }
      }

      li span {
        font-weight: normal;
      }
    }
  }

  & > ul {
    gap: 1.5rem;
  }

  @media #{$breakpoint-md-max} {
    flex-direction: column;
    justify-content: flex-start;
    margin-top: 0;
    padding: 0;
    display: none;

    &.active {
      display: block;
      inset: 0;

      & > ul {
        overflow: auto;
        padding-top: 1rem;
      }
    }
  }
}
</style>
