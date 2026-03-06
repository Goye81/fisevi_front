<template>
  <MedalPanel
    v-if="medalEarned.length && !showModal"
    class="QuizGameView"
    :medals="medalEarned"
    @click="closeModal"
  ></MedalPanel>
  <div
    v-else
    class="QuizGameView"
  >
    <ReturnButton @click="closeModal" />

    <div
      class="bg-image"
      :class="quizTypeImage"
    ></div>  
      <p class="question">{{ quiz.text }}</p>
    <div class="answerContainer">
      <div
        v-for="(answer, index) in quiz.answers"
        :key="'answer_' + index"
        class="answer"
        :class="{ clicked: answerClicked === index, error: showModal && !answerResult }"
        @click="checkAnswer(index)"
      >
        <span class="optionLetter">{{ String.fromCharCode(65 + index) }}</span>
        {{ answer.text }}
      </div>
    </div>
    <Modal
      v-show="showModal"
      size="xl"
      :modal-header="true"
      @close="closeModal"
    >
      <div class="modalContent">
        <div
          class="icon"
          :class="answerResult ? 'success' : 'error'"
        ></div>
        <p class="title">
          {{ answerResult ? 'Felicidades' : 'Lo sentimos' }}
        </p>
        <p class="subtitle">
          {{ answerResult ? '¡tu respuesta es correcta!' : 'esa no es la respuesta correcta.' }}
        </p>
        <p
          v-if="showFeedback"
          class="feedback"
        >
          {{ quiz.feedback }}
        </p>
        <SimpleButton @click="closeModal">Aceptar</SimpleButton>
      </div>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import ReturnButton from '@/components/common/ReturnButton.vue'
import { computed, ref } from 'vue'
import { usePatientStore } from '@/stores/professional/patientStore'
import { getUrlImage } from '@/composables/utils'
import Modal from '@/components/common/Modal.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import MedalPanel from '@/views/patientView/challenge/achievement/MedalPanel.vue'
const { checkQuizAdviceAnswer } = usePatientStore()

const emit = defineEmits(['close'])
const props = defineProps({
  quiz: { type: Object, default: () => ({ type: 0, answers: [], showOnError: 0, showOnSuccess: 0 }) },
})

const quizTypeImage = computed(() => ['food', 'gym'][props.quiz?.type || 0])
const showFeedback = computed(
  () => (props.quiz?.showOnError && !answerResult.value) || (props.quiz?.showOnSuccess && answerResult.value)
)

const answerResult = ref(false)
const medalEarned = ref([])
const showModal = ref(false)
const checkingAnswer = ref(false)
const answerClicked = ref(-1)

const checkAnswer = async (index) => {
  if (!props.quiz?.answers[index]?.id || checkingAnswer.value) return ''
  answerClicked.value = index
  checkingAnswer.value = true
  const data = await checkQuizAdviceAnswer(props.quiz?.answers[index]?.id)
  answerResult.value = data.success
  medalEarned.value = (data.medalEarned || []).map((medal) => ({
    imageUrl: getUrlImage(`@/assets/images/achievements/${medal.code}.svg`),
    name: medal.name,
    description: medal.description,
  }))
  checkingAnswer.value = false
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  if (!medalEarned.value?.length) emit('close')
}
</script>

<style lang="scss" scoped>
.QuizGameView {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;

  .bg-image,
  .icon {
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    aspect-ratio: 1;
  }

  .bg-image {
    &.food {
      background-image: url('@/assets/images/gym/food.png');
      margin: 0 auto;
      height: clamp(200px, 25vh, 350px);
      // width: 100%;
    }

    &.gym {
      background-image: url('@/assets/images/gym/gym.svg');
      margin: 0 auto;
      max-height: 250px;
      width: 100%;
    }
  }

  .question {
    font-size: 1rem;
    font-weight: bold;
    align-self: flex-start;
    margin: 0 0.5rem 1rem;
  }

  .answerContainer {
    display: flex;
    flex-direction: column;
    gap: 1.8vh;
    width: 100%;

    .answer {
      background-color: $color-neutral-lightest;
      border-radius: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1rem;
      cursor: pointer;
      user-select: none;

      .optionLetter {
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border-radius: 100%;
        border: 1px solid $color-primary;
        color: $color-neutral-dark;
        font-weight: bold;
        flex: 0 0 auto;
      }

      &.clicked {
        border: 1px solid $color-primary;
        background-color: $color-primary-lightest;

        .optionLetter {
          background-color: $color-primary;
          color: $color-neutral-lightest;
        }

        &.error {
          border: 1px solid $color-danger;
          background-color: $color-danger-light;

          .optionLetter {
            background-color: $color-danger;
          }
        }
      }
    }
  }

  .icon {
    height: 4rem;
    margin: 0 auto 1rem;

    &.success {
      background-image: url('@/assets/images/icons/claps.svg');
    }

    &.error {
      background-image: url('@/assets/images/icons/error.svg');
    }
  }

  .Modal :deep(.content) {
    max-width: 700px;
    height: fit-content;
    overflow: auto;
  }

  .modalContent {
    padding: 2rem 3rem;

    p {
      margin: 0 auto;

      &.title,
      &.subtitle {
        font-weight: bold;
        font-size: 2rem;
        text-align: center;
        color: $color-neutral-dark;
        line-height: 2.2rem;
      }

      &.title {
        color: $color-primary;
      }

      &.feedback {
        margin: 2rem auto;
      }
    }

    .SimpleButton {
      display: block;
      width: fit-content;
      margin: 0 auto;
    }
  }
}
</style>
