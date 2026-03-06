<template>
  <div class="profileIndex">
    <div class="banner">
      <div class="profileContent">
        <h2>Mis datos</h2>
        <div class="userInfo">
          <Avatar
            size="l"
            :image="imageUrl"
            :name="userName"
            :avatar-id="Number(avatarId)"
          />
          <div class="userDetails">
            <p class="title">{{ fullName }}</p>
            <p class="subtitle">{{ authStore.userData.email }}</p>
            <p class="subtitle">{{ birthDate }} años</p>
          </div>

          <SimpleButton @click="$router.push({ name: 'patients_profile_update' })">Editar perfil</SimpleButton>
        </div>
      </div>
    </div>
    <div class="profileContent">
      <Sessions
        :key="'sessions_' + sessions.length"
        title="Mis sesiones"
        :sessions="sessions"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Avatar from '@/components/common/Avatar.vue'
import SimpleButton from '@/components/common/SimpleButton.vue'
import Sessions from '@/components/common/Sessions.vue'
import { getCurrentAge, getMonday, getMonthAgoDate } from '@/composables/utils'
import { useAuthStore } from '@/stores/authStore'
import { usePatientsStore } from '@/stores/patientsStore'
const authStore = useAuthStore()
const store = usePatientsStore()

const sessions = ref([])

const fullName = computed(() => {
  if (!authStore.userData) return ''

  const { fullName } = authStore.userData
  return `${fullName}`
})
const userName = computed(() => {
  if (!authStore.userData) return ''

  const { shortName } = authStore.userData
  return `${shortName}`
})
const avatarId = computed(() => authStore.userData.avatarId || 1)

const birthDate = computed(() => getCurrentAge(authStore.userData.birthDate))
const imageUrl = computed(
  () => `@/assets/images/avatars/${(authStore.userData.avatarId || 1).toString().padStart(2, '0')}.svg`
)

onMounted(async () => {
  if (authStore.userData.id) {
    sessions.value = await store.loadSessionStats(authStore.userData.id || 0, { from: getMonday(getMonthAgoDate()) })
  }
})
</script>

<style lang="scss" scoped>
.profileIndex {
  .profileContent {
    @include defaultWidth;
    padding: 2rem 1rem;

    h2 {
      margin: 0 0 1rem;
      text-align: center;
    }

    .notFound {
      display: block;
      text-align: center;
    }

    .userInfo {
      display: grid;
      gap: 1rem 2rem;
      grid-template-columns: auto 1fr;
      align-items: center;

      .userDetails {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 0.5rem;

        p {
          margin: 0;
        }

        .title {
          font-size: 1.2rem;
        }

        .subtitle {
          font-size: 0.85rem;
          color: $color-neutral-mid-dark;
        }
      }

      .Avatar {
        grid-row: 1;
        grid-row-end: 3;
      }

      .SimpleButton {
        grid-column-start: 2;
        justify-self: start;
      }
    }
  }

  .banner {
    color: $color-neutral-lightest;
    background-image: var(--bg-banner-gradient);
  }

  @media (max-width: $md + 'px') {
    .profileContent {
      .userDetails {
        margin: 1rem 0;
      }

      .userInfo {
        .Avatar {
          grid-row-end: 1;
        }

        .SimpleButton {
          justify-self: center;
          grid-column-start: 1;
          grid-column-end: 3;
        }
      }
    }
  }
}
</style>
