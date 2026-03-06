<template>
  <div class="EvolutionResume">
    <table>
      <tr>
        <td><b>Fecha de medición:</b></td>
        <td>
          <b>{{ item.date }}</b>
        </td>
      </tr>
      <tr>
        <td>Edad:</td>
        <td>{{ item.age }} años</td>
      </tr>
      <tr>
        <td>Sexo:</td>
        <td>{{ gender }}</td>
      </tr>
      <tr>
        <td>Tanner:</td>
        <td>{{ item.tanner }}</td>
      </tr>
      <tr>
        <td>Estatura:</td>
        <td>{{ numberFormat(item.height) }} cm</td>
      </tr>
      <tr>
        <td>Peso:</td>
        <td>{{ numberFormat(roundNumber(item.weight)) }} kg</td>
      </tr>
      <tr>
        <td>IMC:</td>
        <td>{{ numberFormat(item.bmi) }} kg/m<sup>2</sup></td>
      </tr>
      <tr>
        <td>Grasa corporal:</td>
        <td>{{ numberFormat(item.body_fat) }}%</td>
      </tr>
      <tr>
        <td>Consumo de O<sub>2</sub> pico:</td>
        <td>{{ numberFormat(item.vo2Max) }} mL/kg/min</td>
      </tr>
    </table>
  </div>
</template>

<script setup lang="ts">
import { roundNumber, numberFormat } from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
const store = useProfessionalStore()
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    default: () => ({}),
  },
})

const gender = computed(() =>
  store.patientData.personalData.sex === 'male' || props.item.sex === 'male' ? 'Hombre' : 'Mujer'
)
</script>

<style lang="scss" scoped>
.EvolutionResume {
  width: fit-content;
  padding: 1rem;
  background-color: $color-primary-lightest;

  table {
    width: fit-content;
    border-collapse: collapse;

    td {
      border: solid $color-neutral-mid;
      border-width: 0 0 1px;
      padding: 0.8rem 2rem;
      font-size: 0.9rem;
    }

    tr {
      &:last-child td {
        border: none;
      }
    }
  }
}
</style>
