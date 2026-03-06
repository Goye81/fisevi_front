<template>
  <div class="SessionChallengeRating">
    <BaseModal
      v-model="innerValue"
      title="Valoración del reto"
      size="md"
      padding="2rem 2rem 1rem"
    >
      <div class="formContent">
        <b>{{ item.date }}</b>
        <div class="headerContent">
          <span>Percepción de esfuerzo antes de comenzar el reto:</span>
          <ProgressChart
            type="success"
            :max-value="10"
            :items="[{ label: item.before, value: item.before }]"
          />
        </div>
        <div class="headerContent">
          <span>Percepción de esfuerzo al finalizar el reto:</span>
          <ProgressChart
            type="success"
            :max-value="10"
            :items="[{ label: item.after, value: item.after }]"
          />
        </div>
        <div class="formEvaluation">
          <div class="formInput">
            <label>¿Cuál ha sido el ejercicio que más te ha cansado?</label>
            <span>{{ item.bestExercise || ' ' }}</span>
          </div>
          <div class="formInput">
            <label>¿Cuál ha sido el ejercicio que te ha resultado más difícil?</label>
            <span>{{ item.worstExercise || ' ' }}</span>
          </div>
          <div class="formInput">
            <label>¿Qué ejercicio aeróbico estás realizando esta semana?</label>
            <span>{{ item.aerobicExercise || ' ' }}</span>
          </div>
        </div>
        <SimpleButton @click="closeModal">Aceptar</SimpleButton>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import BaseModal from '@/components/base/BaseModal.vue'
import { computed } from 'vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import ProgressChart from '@/components/professionals/ProgressChart.vue'
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  item: { type: Object, default: () => ({}) },
  modelValue: { type: Boolean, default: true },
})
const innerValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})
const closeModal = () => (innerValue.value = false)
</script>

<style lang="scss" scoped>
.SessionChallengeRating {
  text-align: center;

  .headerContent {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 1rem;

    .badge {
      background-color: $color-neutral-dark;
      color: $color-neutral-lightest;
      padding: 0.25rem 1rem;
      border-radius: 0.25rem;
    }
  }

  .formEvaluation {
    margin-bottom: 1rem;
    text-align: left;

    .formInput {
      display: flex;
      flex-direction: column;
      margin-top: 1rem;

      label {
        margin-bottom: 0.25rem;
      }

      span {
        padding: 0.5rem 1rem;
        min-height: 2.6rem;
        background-color: $color-neutral-lightest;
        color: $color-neutral-mid-darker;
        border: 1px solid $color-neutral-mid;
      }
    }
  }
  :deep(.ProgressChart) {
    &.horizontal {
      min-width: 100px;
    }
    .valueAvg {
      display: none;
    }

    .progressItem {
      width: 100%;
      grid-template-columns: auto 2rem;
      gap: 0;

      .progress-container {
        order: -1;
      }
    }
  }
}
</style>
