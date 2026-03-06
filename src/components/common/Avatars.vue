<template>
  <div class="Avatars">
    <ReturnButton @click="emit('close')">Volver</ReturnButton>

    <span class="title"> Selecciona un avatar </span>

    <div class="avatars-container">
      <Avatar
        v-for="avatar in avatars"
        :key="avatar.id"
        :avatar-id="avatar.id"
        :name="props.name"
        :class="{ focus: avatar.id === selectedAvatar }"
        size="m"
        @click="selectedAvatar = avatar.id"
      />
    </div>

    <BaseButton
      class="accept"
      @click="emit('select-avatar', selectedAvatar)"
    >
      Aceptar
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { AVATARS } from '@/helpers/constants.js'
import BaseButton from '@/components/base/BaseButton.vue'
import Avatar from '@/components/common/Avatar.vue'
import ReturnButton from '@/components/common/ReturnButton.vue'

const DEFAULT_AVATAR_ID = 1

const emit = defineEmits(['select-avatar', 'close'])

const props = defineProps({
  avatarId: {
    type: Number,
    default: null,
  },

  name: {
    type: String,
    required: true,
  },
})

const avatars = ref(AVATARS)
const selectedAvatar = ref(props.avatarId ?? DEFAULT_AVATAR_ID)
</script>

<style lang="scss" scoped>
.Avatars {
  margin: auto;
  max-width: 800px;
  width: 100%;
  padding: $spacing-xl;
  display: grid;
  justify-items: center;

  .ReturnButton {
    margin-bottom: $spacing-s;
  }

  .title {
    font-size: $font-size-2xl;
    margin-bottom: $font-size-2xl;
    margin-top: 10px;
    color: $color-neutral-darker;
  }

  .avatars-container {
    display: grid;
    width: 100%;
    gap: 10px;
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
    margin-bottom: $font-size-2xl;
  }
  .accept {
    margin-top: 20px;
  }
}
</style>
