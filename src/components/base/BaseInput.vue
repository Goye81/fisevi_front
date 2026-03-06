<template>
  <div :class="['BaseInput', `shape--${shape}`]">
    <label
      v-if="label"
      :for="name"
      class="label"
    >
      <span v-html="label" />
    </label>

    <div
      class="input"
      :class="{ 'has-error': !!errorMessage || error.length, success: meta.valid, disabled: $attrs.disabled }"
    >
      <label
        class="before"
        :for="name"
      >
        <slot name="before" />
      </label>

      <input
        :id="name"
        ref="input"
        :type="type"
        :name="name"
        :placeholder="placeholder"
        :value="inputValue || modelValue"
        v-bind="$attrs"
        @input="
          handleChange(($event.target as HTMLInputElement).value),
            emit('update:modelValue', ($event.target as HTMLInputElement).value)
        "
        @blur="handleBlur"
      />

      <div
        v-if="$attrs.disabled"
        class="firefox-disabled-input"
      />

      <span class="after">
        <slot name="after" />
      </span>
    </div>

    <div
      class="example"
      v-html="example"
    />

    <p
      v-show="errorMessage || error.length || meta.valid"
      class="help-message"
    >
      {{ errorMessage || error }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { toRef, watch } from 'vue'
import { useField } from 'vee-validate'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  modelValue: {
    type: [String, Number, Date],
    default: '',
  },
  value: {
    type: [String, Number, Date],
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  shape: {
    type: String,
    default: 'square',
    validator: (value: string) => ['square', 'rounded'].includes(value),
  },
  error: {
    type: String,
    default: '',
  },
  example: {
    type: String,
    default: '',
  },
})

const name = toRef(props, 'name')

const {
  value: inputValue,
  errorMessage,
  handleBlur,
  handleChange,
  meta,
} = useField(name, null, {
  initialValue: props.value,
})

const emit = defineEmits(['update:modelValue'])

watch(
  () => props.value,
  (newValue) => {
    inputValue.value = newValue
  }
)
</script>

<style lang="scss" scoped>
.BaseInput {
  display: grid;
  gap: $spacing-2xs;
  position: relative;

  &.shape {
    &--rounded {
      --border-radius: #{$border-radius-xl};
      --spacing: #{$spacing-m};
    }

    &--square {
      --border-radius: #{$border-radius-m};
      --spacing: #{$spacing-s};
    }
  }

  .label {
    font-weight: normal;
    user-select: none;
  }

  .input {
    display: flex;
    border: 1px solid $color-neutral-mid;
    border-radius: var(--border-radius);
    overflow: hidden;
    background-color: #fff;
    box-shadow: $shadow-xs;
    position: relative;

    &:has(input:focus) {
      border-color: $color-primary;
    }

    .before,
    .after {
      border-left: 1px solid $color-neutral-mid;
      display: grid;
      place-items: center;

      &:empty {
        display: none;
      }
    }

    .before:not(:empty) {
      border-right: 1px solid $color-neutral-mid;
    }

    input {
      all: unset;
      flex: 1;
      padding: $spacing-xs $spacing-m;
      background-color: #fff0;
    }

    .firefox-disabled-input {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: transparent;
      opacity: 0;
    }

    &.disabled {
      background-color: hsl(0, 0%, 95%);
    }
  }

  .example {
    color: $color-neutral-dark;
    font-size: $font-size-s;
  }

  .help-message {
    @include helpMessage;
  }
}
</style>
