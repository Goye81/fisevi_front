<template>
  <div
    class="Card"
    :class="{ active }"
  >
    <img
      class="program-image"
      :src="programData.thumbnail"
    />

    <div class="program-info-container">
      <div class="program-name-container">
        <p class="program-name">{{ programData.name }}</p>

        <div class="level-container">
          <span class="level">{{ `Nivel ${program?.level?.current}` }}</span>

          <div class="progress-bar">
            <span
              v-for="i in program?.level?.total"
              :key="i"
              :class="{ active: i <= (program?.level?.current ?? -1) }"
            />
          </div>
        </div>

        <p class="description">{{ programData.description }}</p>
      </div>

      <div class="program-date-container">
        <p class="program-date">
          <span>{{ `${date.day} / ${date.month}` }}</span>
          <span>{{ `${date.year}` }}</span>
        </p>

        <DoneCircle
          :status="programData.status"
          :value="progress"
        />

        <span
          class="status"
          :class="{ active: programData.isActive() }"
        >
          {{ programData.getStatusText() }}
        </span>
      </div>

      <div
        v-show="!readOnly"
        class="footer"
      >
        <SimpleButton
          v-if="isAvailable"
          :class="{ lock: !isOnDate }"
          @click="emit('open-program', programData.id)"
        >
          {{ isOnDate ? 'Entrar' : outOfDateText }}
        </SimpleButton>
        <span
          v-if="isFileAvailable"
          class="material-link"
          @click="emit('open-file', programData.file)"
        >
          <icon icon="fa-eye" />
          <span>Material necesario</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import DoneCircle from '@/components/common/DoneCircle.vue'
import { computed, ref } from 'vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import { getDateFormatted, getDiffInDays, isAPastDate } from '@/composables/dates'
import Program, { STATUS } from '@/models/patient/Program'

const emit = defineEmits(['open-program', 'open-file'])

const props = defineProps({
  active: {
    type: Boolean,
    default: true,
  },
  program: {
    type: [Program, Object],
    required: true,
  },
  readOnly: {
    type: Boolean,
    default: false,
  },
})

const programData = ref(new Program(props.program))

const date = computed(() => {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }

  const date = getDateFormatted(programData.value?.startAt ?? '', 'es', options)

  const [day, month, year] = date.split(' ')
  return { day, month, year }
})

const progress = computed(() => {
  if (!programData.value.level) return 0

  return (programData.value.level.current / programData.value.level.total) * 100
})

const isAvailable = computed(() => {
  return !(programData.value.status === STATUS.DISABLED)
})

const isFileAvailable = computed(() => {
  return !!programData.value.fileId
})

const isOnDate = computed(() => {
  const startAt = new Date(programData.value.startAt as string)
  return isAPastDate(startAt)
})

const outOfDateText = computed(() => {
  const startAt = new Date(programData.value?.startAt as string)
  const days = getDiffInDays(new Date(), startAt)
  return `Disponible dentro de ${days} ${days !== 1 ? 'días' : 'día'}`
})
</script>

<style lang="scss" scoped>
.Card {
  display: grid;
  grid-template-columns: 1fr 3fr;
  box-shadow: $shadow-m;
  border-radius: 5px;
  overflow: hidden;
  max-width: 1000px;
  max-height: 330px;
  user-select: none;

  .program-image {
    width: 100%;
    min-width: 300px;
    min-height: 200px;
    height: 100%;
    object-fit: cover;
    object-position: center;
    background-color: $color-neutral-mid-light;
  }

  .program-info-container {
    display: grid;
    grid-template-columns: 1fr 150px;
    background-color: #fff;
    padding: $font-spacing-l 0;

    .program-name-container {
      padding: 0 $spacing-l;

      .program-name {
        font-size: $font-size-l;
        font-weight: bold;
        margin: 0;
        margin-bottom: $spacing-s;
        color: $color-neutral-dark;
      }

      .level-container {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
        color: $color-secondary-darker;

        .progress-bar {
          display: flex;
          gap: 0.2rem;

          span {
            height: 1rem;
            width: 1.7rem;
            border-radius: 0.2rem;
            background-color: $color-neutral-light;

            &.active {
              background-color: $color-secondary-darker;
            }
          }
        }
      }

      .description {
        color: $color-secondary-dark;
      }
    }
  }

  .footer {
    padding: 0 $spacing-l;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    grid-column: 1;

    .SimpleButton {
      font-size: 1rem;

      &.lock {
        pointer-events: none;
        opacity: 0.5;
        color: #000;
        background-color: $color-neutral-lighter;
      }
    }

    .material-link {
      color: $color-primary;
      cursor: pointer;
      font-size: 1.3rem;
      display: flex;
      align-items: center;
      white-space: nowrap;
      user-select: none;

      span {
        font-size: 1rem;
        text-decoration: underline;
        margin-left: 0.5rem;
      }
    }
  }

  .program-date-container {
    grid-row: 1 / 3;
    grid-column: 2;
    color: $color-secondary-darker;
    font-size: 2rem;
    font-weight: bold;
    padding: 0 $spacing-l;
    display: grid;
    grid-template-rows: 1fr auto auto;

    .program-date {
      display: grid;
      align-content: flex-start;
      margin: 0;
      text-align: center;
      line-height: initial;

      span:first-child {
        font-weight: 500;
        font-size: $font-size-l;
        text-transform: uppercase;
        white-space: nowrap;
      }
    }

    .DoneCircle {
      margin-bottom: $spacing-s;
    }

    .status {
      text-align: center;
      font-size: 0.9rem;
      font-weight: normal;
      white-space: nowrap;

      &.active {
        color: $color-primary;
      }
    }
  }

  &.active {
    .program-name-container .level-container {
      color: $color-primary;

      .progress-bar span.active {
        background-color: $color-primary;
      }
    }

    .program-name-container .description {
      color: $color-neutral;
    }

    .program-date-container {
      color: $color-neutral-dark;

      .DoneCircle {
        color: $color-primary;
      }
    }
  }

  &:not(&.active) {
    .program-image {
      filter: grayscale(100%);
      opacity: 0.7;
    }
  }

  @media #{$breakpoint-lg-max} {
    grid-template-columns: 1fr;
    max-height: unset;

    .program-image {
      max-height: 200px;
    }

    .program-date-container {
      grid-column: 2;
      grid-row: 1;
    }

    .footer {
      margin-top: $spacing-l;
      grid-column: 1/3;
    }
  }

  @media #{$breakpoint-sm-max} {
    .program-info-container {
      padding: $spacing-m 0;
      grid-template-columns: 1fr;

      .program-name-container {
        .description {
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          height: 3rem;
        }

        .level-container .progress-bar span {
          width: 1rem;
        }
      }
    }

    .program-info-container {
      //   gap: 0.5rem;
      //   padding: 1rem;

      .program-date {
        font-size: 1.5rem;
        padding: 0.5rem;
      }

      .DoneCircle {
        transform: scale(0.8);
      }

      //   .level-container {
      //     .progress-bar span {
      //       width: 1.1rem;
      //     }
      //   }
    }

    .footer {
      margin-top: $spacing-s;
      flex-direction: column-reverse;
      // grid-column-start: 1;
      // grid-column-end: 3;
      gap: $spacing-s;

      .material-link {
        font-size: 1rem;
      }
    }
  }
}
</style>
