<template>
  <div :class="['Avatar', `size--${props.size}`]">
    <img
      v-if="avatarId !== DEFAULT_AVATAR_ID"
      :id="`${avatarId}`"
      class="image"
      :src="getUrlImage(`@/assets/images/avatars/${filename}`)"
      alt="avatar"
    />

    <span
      v-if="!avatarId || avatarId === DEFAULT_AVATAR_ID"
      class="initials"
      >{{ initials }}</span
    >
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getInitials, getUrlImage } from '@/composables/utils'
import { AVATARS } from '@/helpers/constants.js'

const props = defineProps({
  avatarId: {
    type: Number,
    default: 1,
  },

  name: {
    type: String,
    required: true,
  },

  size: {
    type: String,
    default: 's',
    validator: (value: string) => ['s', 'm', 'l'].includes(value),
  },
})
const DEFAULT_AVATAR_ID = 1

const filename = computed(() => {
  const avatar = AVATARS.find((avatar) => avatar.id === props.avatarId)
  return avatar?.filename ?? AVATARS[0].filename
})

const initials = computed(() => getInitials(props.name || ''))
</script>

<style lang="scss" scoped>
.Avatar {
  user-select: none;
  position: relative;
  background: linear-gradient(to top, #b09cdb, $color-primary-light);

  &.size {
    &--s {
      --size: 50px;
      --font: 1rem;
    }

    &--m {
      --size: 80px;
      --font: 1.5rem;
    }

    &--l {
      --size: 110px;
      --font: 2.2rem;

      @media #{$breakpoint-sm-max} {
        --size: 80px;
        --font: 1.25rem;
      }
    }
  }

  width: var(--size);
  height: var(--size);

  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  display: grid;
  place-items: center;
  text-align: center;

  .initials {
    position: absolute;
    color: #fff;
    // font-size: 1.5rem;
    letter-spacing: 0.1rem;
    font-size: var(--font);

    &::first-letter {
      font-size: 1.4em;
    }
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &.focus {
    outline: 3px solid $color-primary;
    outline-offset: -3px;
    border-radius: 50%;
  }
}
</style>
