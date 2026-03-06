<template>
  <div class="AchievementView">
    <div class="banner">
      <div class="icon check"></div>
      <h1>{{ numberFormat(totalProgramPoints) }}</h1>
      <p>puntos acumulados</p>
    </div>

    <div
      v-for="card in programs"
      :key="card.id"
      class="cardContainer"
    >
      <Card
        :program="card"
        :read-only="true"
      />
      <div class="cardBanner">
        <div class="achievementDetails">
          <div class="medal">{{ card.medalsEarned }}</div>
          <div>
            <p class="score">{{ numberFormat(card.totalPoints) }}</p>
            <p>puntos</p>
          </div>
        </div>
        <div class="achievementContainer">
          <div
            v-for="(item, index) in card.medals"
            :key="'card_' + card.id + '_item_' + index"
          >
            <div class="achievementItem">
              <img
                :src="item.image"
                alt=" "
                :class="{ opaque: item.totalReceived < 1 }"
              />
              <span
                v-show="item.totalReceived > 1"
                class="count"
                >x{{ item.totalReceived }}</span
              >
            </div>
          </div>
        </div>
        <span
          v-show="!card.medals.length"
          class="notFound"
          >No hay medallas disponibles</span
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import Card from '@/components/patients/Card.vue'
import { numberFormat } from '@/composables/utils'
import { usePatientProgramStore } from '@/stores/patient/patientProgramStore'
const patientProgramStore = usePatientProgramStore()

const programs = computed(() => patientProgramStore.programsAchievements)
const totalProgramPoints = computed(() => programs.value.reduce((acc, cur) => acc + cur.totalPoints, 0))

onMounted(async () => {
  await patientProgramStore.fetchProgramsAchievements()
})
</script>

<style lang="scss" scoped>
.AchievementView {
  .banner {
    background-image: url('@/assets/images/icons/Confetti.svg'), var(--bg-banner-gradient);
    background-repeat: repeat no-repeat;
    background-position: center top;
    color: $color-primary;
    text-align: center;
    padding: 2rem 1rem;

    .icon {
      margin: 3rem auto 1rem;
      width: 8rem;
      aspect-ratio: 4 / 3;
      background-repeat: no-repeat;
      background-size: contain;
      background-position: center;
    }

    .check {
      background-image: url('@/assets/images/icons/check.svg');
    }

    h1 {
      font-size: 2.5rem;
    }

    h1,
    p {
      margin: 0 auto;
    }

    p {
      color: $color-neutral-mid;
    }
  }

  .cardContainer {
    padding: 0;
    margin: 0 auto;
    max-width: clamp(300px, 100%, 1000px);
    user-select: none;

    :deep(.Card) {
      max-width: initial;
    }

    .Card {
      margin-top: 2rem;
      border-radius: 0.4rem 0.4rem 0 0;
    }

    .cardBanner {
      background-image: var(--bg-banner-gradient);
      min-height: 200px;
      padding: 2rem 1rem;
      margin-bottom: 5rem;
      border-radius: 0 0 0.4rem 0.4rem;

      .achievementDetails {
        color: $color-primary;
        display: grid;
        grid-template-columns: auto auto;
        align-items: center;
        gap: 2rem;
        margin-bottom: 2rem;

        p {
          margin: 0 auto;
          font-size: 1.3rem;
          line-height: 1.6rem;
        }

        .score {
          font-size: 2rem;
          font-weight: bold;
        }

        .medal {
          background-image: url('@/assets/images/icons/medal.svg');
          background-repeat: no-repeat;
          background-size: contain;
          width: 5rem;
          height: 5rem;
          margin: 0 0 0 auto;
          color: $color-neutral-lightest;
          font-size: 1.8rem;
          font-weight: bold;
          padding-top: 2rem;
          text-align: center;
        }
      }

      .achievementContainer {
        display: grid;
        gap: 1rem 2rem;
        grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));

        .achievementItem {
          width: fit-content;
          margin: auto;
          position: relative;

          img {
            width: 7rem;
            height: 7rem;
            object-fit: cover;
            object-position: center;

            &.opaque {
              opacity: 0.2;
            }
          }

          .count {
            position: absolute;
            display: grid;
            place-content: center;
            width: 2.2rem;
            height: 2.2rem;
            inset: 0.25rem auto auto 0.25rem;
            border-radius: 100%;
            background-color: $color-primary;
            color: $color-neutral-lightest;
            font-size: 0.75rem;
            font-weight: bold;
          }
        }
      }

      .notFound {
        display: block;
        color: $color-neutral-lightest;
        text-align: center;
      }

      @media (max-width: $md + 'px') {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>
