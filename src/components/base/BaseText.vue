<template>
  <div class="BaseText">
    <label
      :for="name"
      class="label"
    >
      <span v-if="label">
        {{ label }}
      </span>
    </label>

    <div class="text">
      <label
        class="before"
        :for="name"
      >
        <slot name="before" />
      </label>

      <textarea
        :id="name"
        ref="text"
        v-model="innerValue"
        :name="name"
        :placeholder="placeholder"
        :rows="rows"
        @input="handleChange(($event.target as HTMLTextAreaElement).value)"
        @blur="handleBlur"
      />

      <span class="after">
        <slot name="after" />
      </span>
    </div>

    <span
      v-if="charsLimit >= 0"
      class="chars-limit"
    >
      {{ currentCharacters }} <b>/ {{ charsLimit }} caracteres</b>
    </span>

    <span
      v-if="wordsLimit >= 0"
      class="words-limit"
    >
      {{ currentWords }} <b>/ {{ wordsLimit }} palabras</b>
    </span>
    <p
      v-show="errorMessage || meta.valid"
      class="help-message"
    >
      {{ errorMessage }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { watch, computed, toRef } from 'vue'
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
  value: {
    type: [String, Number],
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  rows: {
    type: Number,
    default: 3,
  },
  charsLimit: {
    type: Number,
    default: -1,
  },
  wordsLimit: {
    type: Number,
    default: -1,
  },
})

const name = toRef(props, 'name')

const {
  value: innerValue,
  errorMessage,
  handleBlur,
  handleChange,
  meta,
} = useField(name, undefined, {
  initialValue: props.value as string,
})

const emit = defineEmits(['update:value', 'update:modelValue'])

// const innerValue: Ref<string> = ref(String(props.value))
watch(innerValue, (value) => {
  sendText(String(value))
})

const currentCharacters = computed(() => innerValue.value.length)
const currentWords = computed(() => {
  return innerValue.value.match(/\b(\w+)\b/g)?.length ?? 0
})

function sendText(value: string): void {
  let newValue = value

  if (props.charsLimit >= 0) {
    newValue = cutExcessCharacters(value)
  }

  if (props.wordsLimit >= 0) {
    newValue = cutExcessWords(value)
  }

  innerValue.value = newValue
  emit('update:value', newValue)
}

function cutExcessCharacters(textToCut: string): string {
  return textToCut.slice(0, props.charsLimit)
}

function cutExcessWords(textToCut: string): string {
  const words = textToCut.split(' ')
  return words.slice(0, props.wordsLimit).join(' ')
}
</script>

<style lang="scss" scoped>
.BaseText {
  display: grid;

  .label {
    font-weight: normal;
    margin-bottom: $spacing-xs;
  }

  .text {
    display: flex;
    border: 1px solid $color-neutral-mid;
    border-radius: $border-radius-m;
    overflow: hidden;
    background-color: #fff;
    box-shadow: $shadow-xs;

    &:has(textarea:focus) {
      border-color: $color-primary;
    }

    .before,
    .after {
      display: grid;
      place-items: center;
    }

    .after:not(:empty) {
      border-left: 1px solid $color-neutral-mid;
    }

    .before:not(:empty) {
      border-right: 1px solid $color-neutral-mid;
    }

    textarea {
      all: unset;
      flex: 1;
      padding: $spacing-xs $spacing-m;
      background-color: #fff0;
    }
  }

  .chars-limit {
    font-size: $font-size-s;
    text-align: right;
  }

  .words-limit {
    font-size: $font-size-s;
    text-align: right;
  }

  .help-message {
    margin: 0;

    &:not(:empty) {
      background-color: hsl(0, 92%, 95%);
      padding: 0.2rem 0.6rem;
      color: hsl(0, 92%, 40%);
      font-size: 0.9rem;
      margin-left: 0.9rem;
    }
  }
}
</style>
