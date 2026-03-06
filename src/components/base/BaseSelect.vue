<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import type { Ref } from 'vue'
import type { Option } from '@/types'
import BaseInput from './BaseInput.vue'
import Tag from '@/components/common/Tag.vue'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
  value: {
    type: [String, Number],
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  options: {
    type: Array as () => Option[],
    required: true,
  },
  modelValue: {
    type: [String, Number],
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
  groupedOptions: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])
const root = ref<HTMLElement | null>(null)
const currentIndex: Ref<number> = ref(-1)

const currentValue = (props.options || []).flat(2).find((o: Option) => o.key === props.value)
const search: Ref<string | number> = ref(currentValue?.value ?? '')
const showOptions: Ref<boolean> = ref(false)
const filteredOptions: Ref<Option[]> = ref(props.options)

onMounted(() => {
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('.SimpleSelect')) {
      return
    }

    showOptions.value = false
  })
})

function selectOption(option: Option): void {
  search.value = option.value
  showOptions.value = false

  emit('update:modelValue', option.key)
}

const toggleShowOptions = () => {
  if (!props.disabled) showOptions.value = !showOptions.value
}
</script>

<template>
  <div
    ref="root"
    class="SimpleSelect"
    :class="{ disabled }"
  >
    <BaseInput
      ref="childComponent"
      v-model="search"
      :value="search"
      data-test-id="option-selected"
      :name="name"
      :label="label"
      :placeholder="placeholder"
      :error="error"
      v-bind="{ disabled: true }"
      @click="toggleShowOptions"
    >
      <template #before>
        <slot name="before" />
      </template>

      <template #after>
        <Tag type="quaternary">
          <icon :icon="showOptions ? 'fa-caret-up' : 'fa-caret-down'" />
        </Tag>
      </template>
    </BaseInput>
    <ul
      v-if="showOptions && !groupedOptions"
      class="options"
    >
      <li
        v-for="(option, index) in filteredOptions"
        :key="index"
        :class="{ active: index === currentIndex }"
        @click="selectOption(option)"
        v-html="option?.valueHtml ?? option.value"
      />
    </ul>
    <ul
      v-if="showOptions && groupedOptions"
      class="options grouped"
    >
      <template
        v-for="([groupName, groupList], indexGroup) in filteredOptions"
        :key="indexGroup"
      >
        {{ groupName }}
        <li
          v-for="(option, index) in groupList"
          :key="index"
          :class="{ active: option.value === currentIndex }"
          @click="selectOption(option)"
          v-html="option?.valueHtml ?? option.value"
        />
      </template>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
.SimpleSelect {
  position: relative;

  .BaseInput {
    cursor: pointer;

    :deep(.disabled) {
      background-color: white;
    }
  }

  &.disabled {
    .BaseInput {
      cursor: pointer;

      :deep(.disabled) {
        background-color: hsl(0, 0%, 95%);
      }
    }
  }

  .BaseInput:has(:v-deep(input:focus)) + ul.options {
    background-color: red;
  }

  .options {
    display: none;
    all: unset;
    position: absolute;
    user-select: none;
    left: 0;
    right: 0;
    max-height: 200px;
    overflow-y: auto;
    background-color: #fff;
    border: 1px solid $color-neutral-mid;
    z-index: 1;
    top: 100%;
    list-style: none;

    li {
      padding: 0.25rem 0.7rem;
      cursor: pointer;

      &:hover,
      &.active {
        background-color: $color-primary-lightest;
      }
    }

    &.grouped {
      font-size: 0.8rem;
      padding-left: 1rem;
      color: $color-neutral;

      li {
        font-size: 1rem;
        padding-left: 2rem;
        margin-left: -1rem;
        color: $color-neutral-darker;
      }
    }
  }
}
</style>
