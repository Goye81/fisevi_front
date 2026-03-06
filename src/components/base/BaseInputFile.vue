<template>
  <div class="BaseInputFile" :class="{disabled}">
    <p v-show="label.length">{{ label }}</p>

    <label class="formInput linkPreview" v-if="showPreview && filePreview.name?.length && !fileName?.length">
      <span class="link">
        <icon
            class="icon"
            icon="fa-eye"
            @click="openUrl"
        />
        <span @click="openUrl">{{filePreview.name}}</span>
      </span>
      <template v-if="!disabled">
        <icon
            class="icon trash"
            icon="fa-trash"
            @click="removeFile"
        />
      </template>
    </label>

    <template v-else>
      <label
          class="formInput"
          @click="selectFile"
      >
        <span v-show="!fileName.length">Examinar</span>
        <icon
            v-if="!disabled"
            class="icon upload"
            v-show="!fileName.length"
            icon="fa-upload"
        />
        <span
            v-show="fileName.length"
            class="link"
        >
        <icon
            class="icon"
            icon="fa-eye"
            @click="openUrl"
        />
          <span @click="openUrl">
            {{ fileName }}
          </span>
        </span>
      </label>

      <icon
          class="icon trash"
          v-show="fileName.length"
          icon="fa-trash"
          @click="removeFile"
      />
    </template>
    <input
      :id="elementID"
      :type="type"
      @change="updateFileList"
      :accept="accept"
    />
    <p
      v-show="error.length"
      class="help-message"
    >
      {{ error }}
    </p>
    <p
      v-show="warning.length && !(fileName.length || (showPreview && filePreview.name?.length))"
      class="help-message warning"
    >
      {{ warning }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { watch, computed, Ref, ref } from 'vue'
import { blobToUrl } from "@/composables/utils";
import { useToast } from 'vue-toastification'
const toast = useToast()

const emit = defineEmits(['update:modelValue', 'remove_file', 'preview'])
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
    default: 'application/pdf,image/*,video/*',
  },
  error: {
    type: String,
    default: '',
  },
  warning: {
    type: String,
    default: '',
  },
  value: {
    type: Object,
    default: null,
  },
  filePreview: {
    type: Object,
    default: () => ({ name: '', url: Object as Blob })
  },
  maxSize: {
    type: Number,
    default: 5_242_880 // 5MB
  },
  alwaysRemove: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const type = ref('file')
const fileName = ref(props.value?.name ?? '')
const file: Ref<File> = ref(props.value ?? {})
const elementID = computed(() => `inputFile_${props.name}`)
const showPreview = ref(true)
const maxFileSizeText = computed(() => {
  const sizes = ['B', 'Kb', 'Mb', 'Gb']
  const index = Math.floor(Math.log(props.maxSize) / Math.log(1024))
  return `${parseFloat((props.maxSize / Math.pow(1024, index)).toFixed(2))} ${sizes[index]}`
})

watch(
  () => props.value,
  (value) => {
    if (value) {
      file.value = value
      fileName.value = value.name
    }
  },
  { immediate: true }
)

const selectFile = (event) => {
  event.preventDefault()
  if (fileName.value.length || props.disabled) return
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
  setTimeout(() => emit('update:modelValue', file.value), 10)
}

// const mountFile = (file) => {
//   if (!file) return

//     file.value = file
//     fileName.value = file.name
//     cleanInputFile()

// }

const removeFile = () => {
  file.value = <File>{}
  fileName.value = ''
  type.value = 'text'
  setTimeout(() => {
    type.value = 'file'
    emit('remove_file')
    showPreview.value = false
    emit('update:modelValue', null)
  }, 10)
}
const openUrl = () => {
  emit('preview', file.value.name ? URL.createObjectURL(file.value) : blobToUrl(props.filePreview.url))
}
const cleanInputFile = () => {
  const MIMEtypes = new RegExp(`(${(props.accept || '').replace(/,/g, '|')})`)
  if (!MIMEtypes.test(file.value.type)) {
    toast.clear()
    toast.error('Tipo de archivo no permitido')
    removeFile()
  } else if (file.value.size >= props.maxSize) {
    toast.clear()
    toast.error(`El archivo excede el tamaño permitido (${maxFileSizeText.value})`)
    removeFile()
  }
}
</script>

<style lang="scss" scoped>
.BaseInputFile {
  width: 100%;
  position: relative;
  user-select: none;

  .formInput {
    @include formInput;
    background-color: #ffffff;
    cursor: initial;

    .link {
      cursor: initial;
      span, .icon {
        color: $color-primary;
      }
      span {
        cursor: pointer;
        margin-left: 0.5rem;
      }
    }
  }

  .icon {
    font-size: 0.9rem;
    cursor: pointer;

    &.upload {
      color: $color-primary;
    }

    &.trash {
      color: $color-danger;
      position: absolute;
      right: 0.8rem;
      margin-top: -1.7rem;
      cursor: pointer;
    }
  }

  .linkPreview .icon.trash {
      margin-top: 0;
  }

  p {
    margin: 0.5rem 0;
  }

  input {
    display: none;
  }

  span {
    color: $color-neutral;
    width: 90%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    &.fileNameText {
      color: $color-primary;
    }
  }

  .help-message {
    @include helpMessage;
    &.warning {
      margin-top: 0;
      filter: hue-rotate(45deg);
    }
  }

  &.disabled {
    .formInput {
      background-color: hsl(0, 0%, 95%);
    }
  }
}
</style>
