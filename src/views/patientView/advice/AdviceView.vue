<template>
  <QuizGameView
    v-if="quizSelected.show"
    :quiz="quizSelected"
    @close="quizSelected.show = false"
  />
  <div
    v-else
    class="AdviceView"
  >
    <div class="PatientBreadcrumb">
      <h1><icon icon="far-regular fa-comment" /> Consejos y recomendaciones</h1>
    </div>
    <div
      v-for="(card, index) in advice"
      v-show="card.links.length"
      :key="'card_' + index"
      class="adviceContainer"
    >
      <Banner
        class="banner"
        :title="card.name"
        :image="card.image"
      >
        <p class="bannerDesc">{{ card.description }}</p>
      </Banner>

      <p class="bannerDesc longDesc">{{ card.description }}</p>

      <div class="linksContainer">
        <IconTextLink
          v-for="(link, indexLinks) in card.links"
          :key="'advice' + index + '_link_' + indexLinks"
          :icon="link.type"
          :text="link.name"
          @click="() => handlingClick(link)"
        />
      </div>

      <SimpleButton
        v-show="(!index && advicesQuizGame.nutrition?.answers?.length) || (index && advicesQuizGame.activity?.answers?.length)
          "
        @click="openQuiz(index)"
      >
        <icon icon="link" /> Demuestra tu conocimiento
      </SimpleButton>
    </div>

    <div
      v-show="!hasAdvicesOrRecomendations"
      class="notFound"
    >
      No tienes asignados consejos nutricionales ni recomendaciones de actividad física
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
import IconTextLink from '@/components/patients/IconTextLink.vue'
import Banner from '@/components/common/Banner.vue'
import { blobToUrl, getServerFile, getUrlImage } from '@/composables/utils'
import { usePatientStore } from '@/stores/professional/patientStore'
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import Modal from '@/components/common/Modal.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import QuizGameView from '@/views/patientView/advice/QuizGameView.vue'
const store = usePatientStore()
const { loadAdvicesQuiz } = usePatientStore()
const authStore = useAuthStore()

const openModal = ref(false)
const iframeSrc = ref('')
const quizSelected = ref({})

const showModal = (data) => {
  openModal.value = true
  iframeSrc.value = typeof data === 'object' ? blobToUrl(data) : data
}

const closeModal = () => {
  openModal.value = false
  iframeSrc.value = ''
}

const handlingClick = (item) => {
  if (item.type === 'file') return showModal(item.file)

  if (item.type === 'link')
    return window.open(!/^https?:\/\//i.test(item.url) ? `https://${item.url}` : item.url, '_blank')
}

const advice = ref([
  {
    id: 1,
    name: 'Consejos nutricionales',
    description:
      'En este apartado dispones de consejos prácticos para llevar una nutrición saludable.',
    image: getUrlImage('@/assets/images/backgrounds/nutrition_banner.jpg'),
    links: [],
  },
  {
    id: 2,
    name: 'Recomendaciones de actividad física',
    description:
      'En este apartado dispones de recomendaciones de actividad física que puedes seguir en tu vida cotidiana.',
    image: getUrlImage('@/assets/images/backgrounds/activity_banner.png'),
    links: [],
  },
])

const advicesQuizGame = computed(() => ({
  nutrition: store.advicesQuizGame.find((quiz) => quiz.type === 0) || {},
  activity: store.advicesQuizGame.find((quiz) => quiz.type === 1) || {},
}))
const hasAdvicesOrRecomendations = computed(() => advice.value[0].links.length || advice.value[1].links.length)

const removeFileExtention = (text) => text.substring(0, text.lastIndexOf('.'))

const openQuiz = (index) => {
  quizSelected.value = index ? advicesQuizGame.value.activity : advicesQuizGame.value.nutrition
  quizSelected.value.show = true
}

onMounted(async () => {
  loadAdvicesQuiz()
  await store.loadGeneralAdvices()
  const {
    generalNutrition,
    nutritionFile,
    nutritionLink,
    nutritionFileName,
    nutritionLinkName,
    generalActivity,
    activityFile,
    activityLink,
    activityFileName,
    activityLinkName,
  } = authStore.userData

  if (generalNutrition) {
    const { nutritionFileId, nutritionFileName } = store.generalAdvices
    const file = await getServerFile(nutritionFileId)
    advice.value[0].links = [
      ...advice.value[0].links,
      { type: 'file', name: removeFileExtention(nutritionFileName), file },
    ]
  }
  if (nutritionFile) {
    const file = await getServerFile(nutritionFile)
    advice.value[0].links = [
      ...advice.value[0].links,
      { type: 'file', name: removeFileExtention(nutritionFileName), file },
    ]
  }
  if (nutritionLink) {
    advice.value[0].links = [...advice.value[0].links, { type: 'link', name: nutritionLinkName, url: nutritionLink }]
  }

  if (generalActivity) {
    const { activityFileId, activityFileName } = store.generalAdvices
    const file = await getServerFile(activityFileId)
    advice.value[1].links = [
      ...advice.value[1].links,
      { type: 'file', name: removeFileExtention(activityFileName), file },
    ]
  }
  if (activityFile) {
    const file = await getServerFile(activityFile)
    advice.value[1].links = [
      ...advice.value[1].links,
      { type: 'file', name: removeFileExtention(activityFileName), file },
    ]
  }
  if (activityLink) {
    advice.value[1].links = [...advice.value[1].links, { type: 'link', name: activityLinkName, url: activityLink }]
  }
})
</script>

<style lang="scss" scoped>
.AdviceView {
  @include bodyWidth;
  @include modalPreview;
  padding: 0 $spacing-xl;

  .banner {
    .bannerDesc {
      display: block;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      text-overflow: ellipsis;
      overflow: hidden;
      color: $color-neutral-lighter;
      font-size: 1.3rem;
      line-height: normal;
      text-wrap: balance;
    }
  }

  .bannerDesc,
  .longDesc {
    max-width: 800px;
    color: $color-tertiary-lighter;
  }

  .longDesc {
    display: none;
    font-size: 1rem;
    line-height: 1.5rem;
    padding: 1rem;
  }

  .linksContainer {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 0 1rem;
    margin: 2rem 0;
  }

  .SimpleButton {
    margin-bottom: 3.5rem;
  }

  .notFound {
    padding: 2rem 0;
  }

  @media (max-width: $lg + 'px') {
    .banner {
      .bannerDesc {
        display: none;
      }
    }

    .longDesc {
      display: block;
    }
  }

  .PatientBreadcrumb {
    @include bodyWidth;
    padding: $font-spacing-xl $spacing-xl;
    color: $color-primary;

    h1 {
      margin: 0;
      font-weight: 700;
      line-height: normal;
    }

    @media (max-width: $md + 'px') {
      padding: 2rem 1rem;
    }
  }
}
</style>
