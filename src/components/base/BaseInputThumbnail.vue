<template>
  <div class="BaseInputThumbnail" :class="{disabled}">
    <p v-show="label.length">{{ label }}</p>
    <div class="imagePreview">
      <div
        v-show="!image && !fileName.length"
        class="image_icon"
        :class="imageClass"
        @click="selectFile"
      />

      <img
        v-show="image || fileName.length && accept === 'image/*'"
        :src="elementUrl ?? image"
        :alt="fileName"
      />

      <video
        :id="videoElementID"
        v-show="fileName.length && accept === 'video/*'"
        :src="elementUrl + '#t=' + time"
      />
    </div>

    <template v-if="!disabled">
      <label
          v-if="!fileName.length"
          class="formInput"
          @click="selectFile"
      >
        <icon
            class="icon upload"
            icon="fa-upload"
        />
        <span>Examinar</span>
      </label>

      <label
          v-else
          class="formInput text-danger"
          @click="removeFile"
      >
        <icon
            class="icon trash"
            v-show="fileName.length"
            icon="fa-trash"
        />
        <span>Eliminar</span>
      </label>
    </template>

    <p
      v-show="error.length"
      class="help-message"
    >
      {{ error }}
    </p>

    <input
      :id="elementID"
      :type="type"
      @change="updateFileList"
      :accept="accept"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
  accept: {
    type: String,
    default: 'image/*',
  },
  error: {
    type: String,
    default: '',
  },
  image: { // base64 / url
    type: String,
    default: null,
  },
  imageClass: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const type = ref('file')
const time = ref(10)
const fileName = ref('')
const file: Ref<File> = ref({})

const elementID = computed(() => `inputFile_${props.name}`)
const videoElementID = computed(() => `inputFile_videoTag_${props.name}`)

const elementUrl = computed(() => {
  if (!file.value.type) return null

  return URL.createObjectURL(file.value)
})

const selectFile = (event) => {
  if (props.disabled) return
  const input = document.getElementById(`${elementID.value}`) as HTMLInputElement
  input.click()
}

const updateFileList = () => {
  file.value = <File>{}
  const input = document.getElementById(`${elementID.value}`) as HTMLInputElement
  if (input.files) {
    const fileList = Array.from(input.files)

    if (fileList.length) {
      file.value = fileList[0]
      fileName.value = fileList[0].name
      cleanInputFile()
    }
  }
  setTimeout(() => {
    emit('update:modelValue', file.value)
  }, 10)
  if (fileName.value.length && props.accept === 'video/*') {
    setTimeout(() => {
      const videoTag = document.getElementById(`${videoElementID.value}`) as HTMLVideoElement
      time.value = Math.ceil(videoTag.duration / 2)
    }, 100)
  }
}

const removeFile = () => {
  file.value = <File>{}
  fileName.value = ''
  type.value = 'text'
  setTimeout(() => {
    type.value = 'file'
    emit('remove_file')
    emit('update:modelValue', null)
  }, 10)
}

const cleanInputFile = () => {
  const MIMEtypes = new RegExp(`(${(props.accept || '').replace(/,/g, '|')})`)
  if (!MIMEtypes.test(file.value.type)) removeFile()
}
</script>

<style lang="scss" scoped>
.BaseInputThumbnail {
  width: 100%;
  position: relative;
  user-select: none;

  .imagePreview {
    margin-bottom: $spacing-2xs;

    img,
    .image_icon,
    video {
      width: clamp(300px, 80%, 400px);
      aspect-ratio: 16 / 9;
      background-color: white;
      border: 1px solid $color-neutral-light;
      border-radius: 0.5rem;
    }

    img,
    video {
      object-position: center;
      object-fit: cover;
    }

    .image_icon {
      background-image: url('@/assets/images/icons/icon-image.svg');
      background-repeat: no-repeat;
      background-position: center;
      background-size: 35%;
      cursor: pointer;

      &.exercise_default {
        background-image:
            url('@/assets/images/icons/icon-image.svg'),
            linear-gradient(0, $color-primary-alpha, $color-primary-alpha),
            url('@/assets/images/backgrounds/exercise-default-img.png');
        background-size: 35%, cover, cover;
      }

      &.program_default {
        background-image:
            url('@/assets/images/icons/icon-image.svg'),
            linear-gradient(0, $color-primary-alpha, $color-primary-alpha),
            url('@/assets/images/backgrounds/program-default-img.jpeg');
        background-size: 35%, cover, cover;
      }
    }
  }

  .formInput {
    color: $color-primary;
    font-size: $font-size-m;
    cursor: pointer;
    padding: $spacing-2xs $spacing-xs;

    &.text-danger {
      color: $color-danger;
    }
  }

  p {
    margin: 0;
  }

  span {
    text-decoration: underline;
    margin-left: $spacing-xs;
  }

  input {
    display: none;
  }

  .help-message {
    @include helpMessage;
    &:not(:empty) {
      margin: 0 0 -1rem;
    }
  }

  &.disabled {
     .imagePreview {
       img,
       .image_icon,
       video {
         background-color: hsl(0, 0%, 95%);
       }
     }
   }
}
</style>
