<template>
  <div class="userProgramsIndex">
    <div class="name-container">
      <p class="name-title">Hola {{ firstName }}.</p>
      <p
        v-if="programs.length !== 0"
        class="description"
      >
        Te damos la bienvenida a la aplicación.<br />
        Entra en el programa que quieras y ejercítate.
      </p>
      <p
        v-else
        class="description"
      >
        En estos momentos no tienes asignado ningún programa.
      </p>
    </div>

    <div
      v-if="activePrograms.length"
      class="active-container"
    >
      <p class="active-title">
        <icon
          class="active-icon"
          icon="fa-solid fa-person-running"
        />
        En marcha
      </p>

      <div class="card-list">
        <Card
          v-for="program in activePrograms"
          :key="program.id"
          :program="program"
          :active="true"
          @open-program="openCurrentProgram"
          @open-file="openFile"
        />
      </div>
    </div>

    <div
      v-if="completedPrograms.length"
      class="done-container"
    >
      <p class="done-title">
        <icon
          class="done-icon"
          icon="fa-solid fa-person-circle-check"
        />
        Histórico
      </p>

      <div class="card-list">
        <Card
          v-for="program in completedPrograms"
          :key="program.id"
          name="completed"
          :program="program"
          :active="false"
          @open-program="openProgram"
          @open-file="openFile"
        />
      </div>
    </div>

    <Modal
      v-show="openModal"
      size="xl"
      :modal-header="true"
      @close="closeModal"
    >
      <iframe
        v-if="iframeSrc.length"
        :src="iframeSrc + '#toolbar=0&navpanes=0'"
      ></iframe>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { usePatientProgramStore } from '@/stores/patient/patientProgramStore'
import Card from '@/components/patients/Card.vue'
import { cleanString, goToRoute } from '@/composables/utils'
import Program from '@/models/patient/Program'
import Modal from '@/components/common/Modal.vue'

const authStore = useAuthStore()
const patientProgramStore = usePatientProgramStore()

const openModal = ref(false)
const iframeSrc = ref('')

const programs = computed(() => patientProgramStore.programs)

const activePrograms = computed(() => {
  const activeStatus = Program.getActiveStatus()
  return programs.value.filter((program) => activeStatus.includes(program.status))
})

const completedPrograms = computed(() => {
  const activeStatus = Program.getActiveStatus()
  return programs.value.filter((program) => !activeStatus.includes(program.status))
})

const firstName = computed(() => {
  return cleanString(authStore.userData?.firstName || '')
})

defineProps({
  name: {
    type: String,
    default: undefined,
  },
})

const openProgram = (programId: number) => {
  goToRoute('patients_program_details', { id: programId })
}

const openCurrentProgram = (programId: number) => {
  goToRoute('patients_program_current_level', { id: programId })
}

const closeModal = () => {
  iframeSrc.value = ''
  openModal.value = false
}

const openFile = (value) => {
  openModal.value = true
  iframeSrc.value = value
}

onMounted(async () => {
  await patientProgramStore.fetchPrograms()
})
</script>

<style lang="scss" scoped>
.userProgramsIndex {
  @include bodyWidth;
  padding: $spacing-xl;

  p {
    margin: 0;

    &.name-title {
      font-size: 2rem;
      font-weight: bold;
      margin-bottom: $spacing-xs;

      @media #{$breakpoint-sm-max} {
        font-size: 1.6rem;
      }
    }

    &.description {
      margin-bottom: $font-spacing-xl;
      font-size: 1.2rem;
      line-height: 1.5rem;
      color: $color-neutral;

      @media #{$breakpoint-sm-max} {
        font-size: 1rem;
      }
    }
  }

  .active-title,
  .done-title {
    font-size: $font-size-xl;
    margin-bottom: $spacing-s;
  }

  .active-title {
    color: $color-primary;
  }

  .done-title {
    color: $color-neutral-dark;
  }

  .card-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: $font-spacing-2xl;
  }

  iframe {
    width: 100%;
    height: 100%;
  }

  @media #{$breakpoint-sm-max} {
    .Modal {
      padding: 0 !important;
    }
  }
}
</style>
