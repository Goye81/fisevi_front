<template>
  <div class="EditInfo">
    <p v-if="createdAt">
      Fecha de creación: <b>{{ dateFormat(createdAt) }}</b> <icon icon="fa-user"></icon> {{ createdBy }}
    </p>
    <p v-if="updatedAt">
      Última modificación: <b>{{ dateFormat(updatedAt) }}</b> <icon icon="fa-user"></icon>
      {{ updatedBy }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { validDate } from '@/composables/validator'

defineProps({
  createdAt: {
    type: String,
    default: '',
  },
  updatedAt: {
    type: String,
    default: '',
  },
  createdBy: {
    type: String,
    default: '',
  },
  updatedBy: {
    type: String,
    default: '',
  },
})

const dateFormat = (date) => {
  if (!validDate(date)) return ''

  const dateObj = new Date(date)
  return `${dateObj.getFullYear()}/${String(dateObj.getMonth() + 1).padStart(2, '0')}/${String(
    dateObj.getDate()
  ).padStart(2, '0')}`
}
</script>

<style lang="scss" scoped>
.EditInfo {
  border: solid $color-neutral-light;
  border-width: 2px 0 0 0;
  padding: 0.5rem 1rem;
  margin: 1rem auto 0;

  p {
    margin: 0;
    text-align: right;
    font-size: 0.9rem;
    color: $color-neutral-mid-dark;
  }

  b {
    margin-right: 0.5rem;
  }
}
</style>
