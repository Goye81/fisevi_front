<template>
  <div class="PatientResume">
    <Avatar
      size="l"
      :avatar-id="personalData.avatarId"
      :name="shortName"
    />
    <p class="title">{{ firstName }}</p>
    <span v-show="showAge">{{ age }} años</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Avatar from '@/components/common/Avatar.vue'
import { getCurrentAge, dateFormat } from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
const store = useProfessionalStore()

const personalData = computed(() => store.patientData.personalData)
const shortName = computed(() => store.getPatientShortName())
const firstName = computed(() => personalData.value.firstName)
const age = computed(() => getCurrentAge(dateFormat(personalData.value.birthDate)))
const showAge = computed(() => !!personalData.value.birthDate)
</script>

<style lang="scss" scoped>
.PatientResume {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;

  p {
    font-size: 1.4rem;
    margin: 0.5rem 0;
    word-break: break-word;
    text-align: center;
  }
  span {
    color: $color-neutral-mid-dark;
  }
}
</style>
