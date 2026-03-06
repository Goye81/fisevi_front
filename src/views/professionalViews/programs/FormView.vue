<template>
  <div class="programsForm">
    <ReturnText @click="goToRoute('professional_programs')" />
    <TabsPanel
      :tabs="tabs"
      @current-tab="setActiveTab"
    />
    <div class="tabs-content">
      <FormTab1
        v-show="!activeTab.value"
        :program-data="programData.program"
        :show-thumbnail="showThumbnail"
        :read-only="readOnly"
        class="formTab"
      />
      <FormTab2
        v-show="activeTab.value === 1 && params.id > 0"
        :program-data="programData.levels"
        :medal-prodigy-level="programData.program.medalProdigyLevel"
        :read-only="readOnly || isAssigned"
        class="formTab"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ReturnText from '@/components/professionals/ReturnText.vue'
import { getRouteParams, goToRoute } from '@/composables/utils'
import { computed, onMounted, type Ref, ref, watch } from 'vue'
import TabsPanel from '@/components/professionals/TabsPanel.vue'
import FormTab1 from '@/views/professionalViews/programs/form/FormTab1.vue'
import FormTab2 from '@/views/professionalViews/programs/form/FormTab2.vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import type { ProgramData } from '@/types/professionalTypes'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const { loadProgramDetails } = useProfessionalStore()
const params = getRouteParams()

const programData: Ref<ProgramData> = ref({
  program: {
    name: '',
    description: '',
    category: '',
    isReady: 0,
    isPublic: 0,
    isActive: 1,
    file: {} as File,
    thumbnail: {} as File,
    isAssigned: 0,
    medalProdigyLevel: -1,
  },
  levels: [],
})

const tabs = ref(['Propiedades'])
const activeTab = ref(0)
const showThumbnail = ref(false)
const setActiveTab = (value: number) => (activeTab.value = value)
const isAssigned = computed(() => programData.value.program.isAssigned === 1)
const isReady = computed(() => programData.value.levels.every((level) => level.exercises?.length > 0))
const readOnly = ref(false)

watch(isReady, () => {
  programData.value.program.isReady = isReady.value ? 1 : 0
})

onMounted(async () => {
  if (params.id > 0) {
    programData.value = await loadProgramDetails(params.id)
    tabs.value = ['Propiedades', 'Niveles']

    if (
      programData.value &&
      programData.value.program &&
      programData.value.program.creationUser &&
      programData.value.program.creationUser.id !== authStore.userData.id &&
      !authStore.isAdmin
    ) {
      readOnly.value = true
    }
  }
  showThumbnail.value = true
})
</script>

<style lang="scss" scoped>
.programsForm {
  .tabs-content {
    background-color: $color-neutral-lightest;
    min-height: calc(100% - 6.5rem);

    .formTab {
      width: clamp(340px, 100%, 1400px);
      margin: auto;
      padding: 2rem 1rem;
    }
  }
}
</style>
