<template>
  <div class="patientTracking">
    <ReturnText @click="goToRoute('professional_patients_form', { id: params.patientId })" />
    <div class="trackingForm">
      <section>
        <h2>{{ store.programSelected?.name }}</h2>
        <div class="info">
          <Avatar
            size="l"
            :name="shortName"
            :avatar-id="personalData.avatarId"
          />
          <div>
            <p>
              <span>Paciente:</span>
              <span>{{ fullName }}</span>
            </p>
            <p>
              <span>Periodo:</span>
              <span>{{ store.programSelected?.period }}</span>
            </p>
            <p>
              <span>Estado:</span>
              <span>{{ programStatusText }}</span>
            </p>
          </div>
          <div
            v-if="programStatusText === 'En marcha' && !readOnly"
            class="buttonContainer"
          >
            <Tooltip
              message="Si se asigna un programa a un paciente por error, debe ser deshabilitado.
            Si el paciente nunca completó el programa y se le quiere asignar otro, primero debe deshabilitarse éste."
            />
            <SimpleButton @click="disableProgram">Deshabilitar</SimpleButton>
          </div>
        </div>
      </section>

      <section v-if="progressData.length > 0">
        <h2>Progreso</h2>
        <div class="ProgressContent">
          <p>Nivel</p>
          <p>Progreso</p>
        </div>
        <ProgressChart
          :items="progressData"
          type="success"
          :current-value-as-label="true"
        />
      </section>

      <section v-if="sessionData.length > 0">
        <h2>
          Sesiones y valoraciónes de retos
          <Tooltip
            message="La duración de una sesión se calcula desde que el/la paciente visualiza el primer ejercicio hasta
             que llega al formulario de valoración del reto (rellene el formulario o no)"
          />
        </h2>
        <CustomTable
          :cells="cellsConfig"
          :data="sessionData"
          @click="setModalData"
        />
        <p class="durationTextDesc">
          <icon icon="fa-clock"></icon>
          Duración total de las sesiones: {{ store.patientSessionData.totalDuration || '0 segundos' }}
        </p>
        <ExcelGenerator :options="excelOptions">Exportar sesiones</ExcelGenerator>
        <SessionChallengeRating
          v-model="showModal"
          :item="modalContent"
        />
      </section>

      <section v-if="false">
        <h2>Valoración del programa</h2>
        <p v-if="!valoration.programRating && !valoration.experienceRating && !valoration.comment?.length">
          No se ha registrado una valoración
        </p>
        <div
          v-else
          class="ratingSection"
        >
          <SmileRating
            v-model="valoration.programRating"
            name="programRating"
            :disabled="true"
            label="¿Qué te ha parecido el programa de ejercicios?"
          />
          <SmileRating
            v-model="valoration.experienceRating"
            name="experienceRating"
            :disabled="true"
            label="¿Te gusta la experiencia que ofrece la plataforma?"
          />
          <SimpleTextArea
            v-model="valoration.comment"
            name="comment"
            :read-only="true"
            label="¿Cómo mejorarías la experiencia?"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import ReturnText from '@/components/professionals/ReturnText.vue'
import Avatar from '@/components/common/Avatar.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import ProgressChart from '@/components/professionals/ProgressChart.vue'
import CustomTable from '@/components/professionals/CustomTable.vue'
import tableConfig from '@/json/sessionsAndRatingTable.json'
import SimpleTextArea from '@/components/base/SimpleTextArea.vue'
import SmileRating from '@/components/professionals/SmileRating.vue'
import SessionChallengeRating from '@/components/modals/professionals/SessionChallengeRating.vue'
import { computed, onMounted, ref } from 'vue'
import {
  goToRoute,
  getRouteParams,
  cleanString,
  getGenderText,
  dateFormat,
  getHospitalNameById,
  getFileName,
  dateTimeFormat,
} from '@/composables/utils'
import { useProfessionalStore } from '@/stores/professionalStore'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from 'vue-toastification'
import Tooltip from '@/components/common/Tooltip.vue'
import ExcelGenerator from '@/components/common/ExcelGenerator.vue'
const toast = useToast()
const store = useProfessionalStore()
const authStore = useAuthStore()
const params = getRouteParams()

const cellsConfig = ref(tableConfig)

const trackingData = computed(() => store.programSelected?.details)
const personalData = computed(() => store.patientData.personalData)
const fullName = computed(() => {
  return cleanString(`${personalData.value.firstName || ''} ${personalData.value.lastName || ''}`)
})
const shortName = computed(() => store.getPatientShortName())
const programStatusText = computed(
  () => ['En marcha', 'En marcha', 'Completado', 'Deshabilitado', 'Oculto'][trackingData.value?.status || 0]
)

const readOnly = ref(false)

const sessionData = ref([])

const progressData = ref([])

const valoration = ref({
  programRating: 0,
  experienceRating: 0,
  comment: '',
})

const showModal = ref(false)
const modalContent = ref({})

const excelOptions = computed(() => ({
  tables: [
    {
      name: 'DATOS PACIENTE',
      key: 'personalData',
      cells: [
        { name: '', key: 'title' },
        { name: '', key: 'value' },
      ],
    },
    {
      name: 'DATOS PROGRAMA',
      key: 'programData',
      cells: [
        { name: '', key: 'title' },
        { name: '', key: 'value' },
      ],
    },
    {
      name: 'ASIGNACIÓN DE PROGRAMA A PACIENTE',
      key: 'programAsignation',
      cells: [
        { name: '', key: 'title' },
        { name: '', key: 'value' },
      ],
    },
    {
      name: 'SESIONES',
      key: 'sessions',
      header:
        'Nota: las sesiones sin valoración de el/la paciente, sin percepciones, corresponden a retos que el/la paciente realizó parcialmente en la aplicación.',
      cells: [
        { name: 'Cuándo', key: 'date' },
        { name: 'Duración (en segundos)', key: 'durationInSeconds' },
        { name: 'Nivel', key: 'level' },
        { name: 'Percepción de esfuerzo antes de comenzar el reto', key: 'before' },
        { name: 'Percepción de esfuerzo al finalizar el reto', key: 'after' },
        { name: '¿Cuál ha sido el ejercicio que más te ha cansado?', key: 'bestExercise' },
        { name: '¿Cuál ha sido el ejercicio que te ha resultado más difícil?', key: 'worstExercise' },
        { name: '¿Qué ejercicio aeróbico estás realizando esta semana?', key: 'aerobicExercise' },
      ],
    },
  ],
  sourceData: {
    personalData: [
      { title: 'Nombre', value: personalData.value.firstName },
      { title: 'Apellidos', value: personalData.value.lastName },
      { title: 'Email', value: personalData.value.email },
      { title: 'ID', value: personalData.value.userId },
      { title: 'Sexo', value: getGenderText(personalData.value.sex) },
      { title: 'Fecha de nacimiento', value: dateFormat(personalData.value.birthDate) },
      { title: 'Hospital', value: getHospitalNameById(store.hospitalsData, personalData.value.hospitalId) },
    ],
    programData: [
      { title: 'Nombre', value: store.programSelected?.name },
      { title: 'ID en IMPaCT', value: store.programSelected?.id },
    ],
    programAsignation: [
      { title: 'Inicio', value: trackingData.value?.startAt || '' },
      { title: 'Fin', value: trackingData.value?.finishAt || '' },
      { title: 'Estado', value: programStatusText.value },
    ],
    sessions: sessionData.value.map((session) => ({ ...session, date: dateTimeFormat(session.date) })),
  },
  sheetName: 'Sesiones',
  merges: [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 1 } },
    { s: { r: 9, c: 0 }, e: { r: 9, c: 1 } },
    { s: { r: 13, c: 0 }, e: { r: 13, c: 1 } },
    { s: { r: 18, c: 0 }, e: { r: 18, c: 1 } },
    { s: { r: 19, c: 0 }, e: { r: 19, c: 7 } },
  ],
  fileName: getFileName(`Sesiones de ${fullName.value}`),
}))

const setModalData = (data) => {
  if (data.before + data.after > 1) {
    showModal.value = true
    modalContent.value = { ...data }
  }
}

const disableProgram = async () => {
  if (await store.deleteAssignedPatientProgram(params.id)) {
    goToRoute('professional_patients_form', { id: params.patientId })
    toast.success('El programa se ha deshabilitado con éxito')
  }
}

onMounted(async () => {
  if (!trackingData.value) {
    await store.initPatientsData(params.patientId)
    await store.loadHospitalsData()
    store.patientData.programs.map((program) => {
      if (`${program.id}` === `${params.id}`) {
        store.setProgramSelected({
          id: program.id,
          name: program.programId?.name || 'Programa Asignado',
          period: `${(program.startAt || '').replaceAll('-', '/')} - ${(program.finishAt || '').replaceAll('-', '/')}`,
          asignatedBy: program.professionalId?.name || '',
          details: program,
        })

        valoration.value.experienceRating = parseInt(trackingData.value.platformFeedback || '0', 10)
        valoration.value.programRating = parseInt(trackingData.value.program_feedback || '0', 10)
        valoration.value.comment = trackingData.value.improvement_feedback
      }
    })
  } else {
    const program = store.programSelected
    store.setProgramSelected({
      ...program,
      period: `${(program.details.startAt || '').replaceAll('-', '/')} - ${(program.details.finishAt || '').replaceAll(
        '-',
        '/'
      )}`,
    })
  }
  await store.loadPatientSessions(params.patientId, params.id)
  if (store.patientSessionData.sessions.length) {
    sessionData.value = store.patientSessionData.sessions
  }
  await store.loadPatientProgress(params.id)
  if (store.patientProgressData.progress.length > 0) {
    progressData.value = store.patientProgressData.progress.map((item) => {
      return {
        label: item.order,
        value: item.progress,
      }
    })
  }
  readOnly.value =
    !authStore.isAdmin && `${store.patientData.personalData.hospitalId}` !== `${authStore.userData.hospitalId}`
})
</script>

<style lang="scss" scoped>
.patientTracking {
  .trackingForm {
    width: clamp(340px, 100%, 1400px);
    margin: 0 auto;
    padding: 0 1rem;

    section {
      padding: 2rem 0 1.5rem;
      border: 0 solid $color-neutral;

      &:not(:last-child) {
        border-width: 0 0 1px;
      }

      &:first-child {
        padding-top: 0;
      }

      h2 {
        color: $color-neutral-dark;
        margin: 0 0 1.5rem;
      }
    }

    .info {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 3rem;

      p {
        display: grid;
        grid-template-columns: 6rem auto;
        margin: 0.5rem;
      }

      .buttonContainer {
        margin-left: auto;
        margin-right: 0;
        align-self: flex-end;
      }
    }

    .ProgressContent,
    .ProgressChart {
      background-color: white;
      max-width: 500px;
    }

    .ProgressContent {
      display: grid;
      grid-template-columns: 3rem auto;
      padding: 2rem 2rem 0;
      text-align: center;

      p {
        border: solid $color-neutral-light;
        border-width: 0 0 1px;
        margin: 0;
        padding-bottom: 0.5rem;
      }
    }

    .ProgressChart {
      padding: 1rem 2rem 2rem;

      :deep(.progressItem) {
        .label {
          padding: 0.25rem 0.5rem;
          background-color: $color-neutral-light;
          border-radius: 0.5rem;
          place-self: center;
        }

        .valueAvg {
          display: none;
        }
      }
    }

    .durationTextDesc {
      color: $color-neutral-darker;
      margin: 1rem 0 2rem;
    }

    .ratingSection {
      display: flex;
      flex-direction: column;
      gap: 2rem;

      .SmileRating {
        max-width: 400px;
      }

      .SimpleButton {
        align-self: start;
      }
    }

    .CustomTable {
      background-color: white;
    }
  }
}
</style>
