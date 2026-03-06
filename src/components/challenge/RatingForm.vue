<template>
  <Form
    ref="form"
    class="RatingForm"
    :validation-schema="schema"
    @submit="onSubmit"
  >
    <div class="rating-type">
      <div class="row">
        <p>¿Cual era tu percepción de esfuerzo antes de comenzar el reto?</p>

        <RangeSlider
          v-model="formValues.S1"
          @update:value="formValues.S1 = $event"
        />
        <p
          v-if="!formValues.S1 && tryToSubmit"
          class="help-message"
        >
          Este campo es obligatorio
        </p>
      </div>

      <div class="row">
        <p>¿Cuál ha sido tu percepción de esfuerzo al finalizar el reto?</p>

        <RangeSlider
          v-model="formValues.S2"
          @update:value="formValues.S2 = $event"
        />
        <p
          v-if="!formValues.S2 && tryToSubmit"
          class="help-message"
        >
          Este campo es obligatorio
        </p>
      </div>
    </div>

    <div class="input-type">
      <div class="row">
        <p>¿Cuál ha sido el ejercicio que más te ha cansado?</p>
        <BaseInput
          v-model="formValues.Q1"
          name="Q1"
        />
      </div>

      <div class="row">
        <p>¿Cuál ha sido el ejercicio que te ha resultado más difícil?</p>

        <BaseInput
          v-model="formValues.Q2"
          name="Q2"
        />
      </div>

      <div class="row">
        <p>
          ¿Qué ejercicio aeróbico estás realizando esta semana?
          <small>Por ejemplo: correr, bicicleta, natación...</small>
        </p>

        <BaseInput
          v-model="formValues.Q3"
          name="Q3"
        />
      </div>
    </div>

    <BaseButton
      shape="rounded"
      :is-submit="true"
    >
      Enviar
    </BaseButton>
  </Form>
</template>

<script setup lang="ts">
import * as Yup from 'yup'
import { ref } from 'vue'
import { Form } from 'vee-validate'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import RangeSlider from '@/components/common/RangeSlider.vue'

const emit = defineEmits(['submit'])

const tryToSubmit = ref(false)

const schema = Yup.object().shape({
  // Q1: Yup.string().required('Este campo es obligatorio'),
  // Q2: Yup.string().required('Este campo es obligatorio'),
  // Q3: Yup.string().required('Este campo es obligatorio'),
})

const formValues = ref({
  S1: null,
  S2: null,
  Q1: '',
  Q2: '',
  Q3: '',
})

const onSubmit = () => {
  if (formValues.value.S1 === null || formValues.value.S2 === null) {
    tryToSubmit.value = true
    return
  }

  const values = formValues.value
  emit('submit', values)
}
</script>

<style scoped lang="scss">
.RatingForm {
  max-width: 600px;
  margin: auto;

  p {
    margin-top: 0;
    margin-bottom: $font-spacing-m;
  }

  .input-type,
  .rating-type {
    padding: $font-spacing-xl;

    .row:last-child {
      margin-bottom: 0;
    }

    small {
      display: block;
    }

    :deep(.input) {
      text-align: left;
    }
  }

  .rating-type {
    border-radius: 5px;
    background-color: #fff;
    box-shadow: $shadow-s;
  }

  .row {
    margin-bottom: $font-spacing-l;
  }

  .BaseButton {
    margin: auto;
  }

  .help-message:not(:empty) {
    @include helpMessage;
  }
}
</style>
