<template>
  <div class="Header">
    <div class="menu-container">
      <div class="logo-container">
        <img
          src="@/assets/images/logos/logo.svg"
          alt="IMPaCT"
          @click="closeAndGo('patients_program_list')"
        />
      </div>

      <nav class="menu">
        <button @click="toggleMenuOpen">
          <icon
            class="bars"
            icon="fa-solid fa-bars"
          />
        </button>
        <ul :class="{ 'menu-open': isMenuOpen }">
          <li
            v-for="(menuItem, i) in menu"
            :key="i"
            :class="{ active: currentRoute === menuItem.link }"
            :title="menuItem.text"
            @click="closeAndGo(menuItem.link)"
          >
            <icon
              class="icon"
              :icon="menuItem.icon"
            />
            {{ menuItem.text }}
          </li>
        </ul>
      </nav>
      <div class="register">
        <Avatar
          :image="imageUrl"
          size="s"
          :name="userName"
          :avatar-id="Number(avatarId)"
          @click="setMenuProfileOpen(!isMenuProfileOpen)"
        />
        <ul :class="{ active: isMenuProfileOpen }">
          <li class="profile-menu-header">
            <Avatar
              size="m"
              :image="imageUrl"
              :avatar-id="Number(avatarId)"
              :name="userName"
            />

            <div>
              <p class="title">{{ fullName }}</p>
              <p class="subtitle">{{ authStore.userData.email }}</p>
            </div>
          </li>
          <li
            class="profile-menu-item"
            @click="closeAndGo('patients_achievement')"
          >
            <icon icon="fa-shield" />
            <div>
              <p class="title">Tus logros</p>
              <p class="subtitle">Consulta tu avance en la aplicación</p>
            </div>
          </li>
          <li
            class="profile-menu-item"
            @click="closeAndGo('patients_profile_index')"
          >
            <icon icon="fa-user" />
            <div>
              <p class="title">Mi perfil</p>
              <p class="subtitle">Ajusta tus datos personales</p>
            </div>
          </li>
          <li
            class="profile-menu-item"
            @click="authStore.logout()"
          >
            <icon icon="fa-door-open" />
            <div>
              <p class="title">Salir</p>
              <p class="subtitle">Cierra sesión y abandona la aplicación</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import Avatar from '@/components/common/Avatar.vue'
import { goToRoute, isWordInText } from '@/composables/utils'
import { usePatientsStore } from '@/stores/patientsStore'
import { useAuthStore } from '@/stores/authStore'
const authStore = useAuthStore()
const store = usePatientsStore()

const isMenuOpen = ref(false)
const menu = ref([
  { text: 'Programas', link: 'patients_program_list', icon: 'fa-solid fa-person-running' },
  { text: 'Consejos', link: 'patients_advice', icon: 'far-regular fa-comment' },
  { text: 'Ayuda', link: 'patients_help', icon: 'far-regular fa-circle-question' },
])
const currentRoute = ref('')
const userName = computed(() => authStore.userData.shortName || '')
const fullName = computed(() => authStore.userData.fullName || '')
const avatarId = computed(() => authStore.userData.avatarId || 1)
const imageUrl = computed(
  () => `@/assets/images/avatars/${(authStore.userData.avatarId || 1).toString().padStart(2, '0')}.svg`
)
const isMenuProfileOpen = computed(() => store.sharedData.isMenuProfileOpen)

const setMenuProfileOpen = (value: boolean) => {
  store.setSharedData('isMenuProfileOpen', value)
  if (value) {
    isMenuOpen.value = false
  }
}

const closeMenu = () => {
  setMenuProfileOpen(false)
  isMenuOpen.value = false
}

const toggleMenuOpen = () => {
  isMenuOpen.value = !isMenuOpen.value
  if (isMenuOpen.value && store.sharedData.isMenuProfileOpen) {
    store.setSharedData('isMenuProfileOpen', false)
  }
}

const closeAndGo = (link: string) => {
  currentRoute.value = link
  closeMenu()
  goToRoute(link)
}

onMounted(() => {
  const routeName = `${useRoute().name || ''}`
  if (isWordInText('program', routeName)) currentRoute.value = 'patients_program_list'
  if (routeName === 'patients_advice') currentRoute.value = 'patients_advice'
  if (routeName === 'patients_help') currentRoute.value = 'patients_help'

  menu.value = [
    { text: 'Programas', link: 'patients_program_list', icon: 'fa-solid fa-person-running' },
    { text: 'Ayuda', link: 'patients_help', icon: 'far-regular fa-circle-question' },
  ]

  const { generalNutrition, nutritionFile, nutritionLink, generalActivity, activityFile, activityLink } =
    authStore.userData

  if (generalNutrition || nutritionFile || nutritionLink || generalActivity || activityFile || activityLink) {
    menu.value = [
      { text: 'Programas', link: 'patients_program_list', icon: 'fa-solid fa-person-running' },
      { text: 'Consejos', link: 'patients_advice', icon: 'far-regular fa-comment' },
      { text: 'Ayuda', link: 'patients_help', icon: 'far-regular fa-circle-question' },
    ]
  }
})
</script>

<style lang="scss" scoped>
.Header {
  left: 0;
  right: 0;
  top: 0;
  width: 100%;
  height: 4rem;
  background-color: $color-tertiary-dark;
  position: fixed;
  z-index: 10;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16);
  user-select: none;
  display: grid;

  .menu-container {
    @include bodyWidth;
    padding: 0 $spacing-xl;
    display: flex;
    gap: 2rem;
    align-items: center;
    // justify-content: space-between;

    .logo-container {
      display: grid;

      img {
        height: 2.5rem;
        cursor: pointer;
      }
    }

    .menu {
      margin-left: 3rem;

      button {
        display: none;
      }

      ul {
        display: flex;
        gap: 3rem;
        list-style: none;
        margin: 0;
        padding: 0;

        li {
          font-size: 1rem;
          font-weight: normal;
          color: $color-neutral-mid-light;
          text-decoration: none;
          cursor: pointer;
          position: relative;

          &:hover,
          &.active {
            color: $color-primary-light;

            &::after {
              width: 100%;
            }
          }
        }
      }
    }

    .register {
      margin-left: auto;
      cursor: pointer;
      display: flex;
      position: relative;

      ul {
        position: absolute;
        list-style: none;
        right: -1.5rem;
        padding: 0;
        margin: 0;
        top: 57px;
        box-shadow: $shadow-m;
        display: none;
        width: 100vw;
        max-width: 24rem;

        &.active {
          display: block;
        }

        li {
          padding: 1rem;
          display: grid;
          gap: 0.5rem;
          align-items: center;
          font-size: 1.5rem;

          > div {
            min-width: 0;
          }

          p {
            font-size: 1rem;
            margin: 0;
          }

          &.profile-menu-header {
            gap: 1rem;
            grid-template-columns: auto 1fr;
            background-color: $color-tertiary-light;
            cursor: initial;

            .title {
              color: $color-neutral-lightest;
            }

            .subtitle {
              color: $color-neutral-light;
              opacity: 0.7;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }

          &.profile-menu-item {
            grid-template-columns: 2rem auto;
            background-color: $color-tertiary-lightest;

            @media #{$breakpoint-sm-max} {
              font-size: 1.3rem !important;
              gap: 0.2rem;
            }

            p {
              &.title {
                color: $color-neutral-dark;
                font-weight: bold;
              }

              &.subtitle {
                color: $color-tertiary-light;
                opacity: 0.7;

                @media #{$breakpoint-sm-max} {
                  font-size: 0.9rem;
                }
              }
            }

            &:hover {
              background-color: $color-neutral-lightest;
            }
          }
        }
      }
    }

    @media (max-width: 650px) {
      .logo-container {
        display: none;
      }

      .menu {
        margin: 0;

        button {
          display: block;
          background-color: transparent;
          border: none;
          font-size: 1.5rem;
          color: white;
          cursor: pointer;
        }

        .menu-open {
          display: block;
          position: absolute;
          top: 100%;
          left: 0;
          padding: 0 3rem;
          width: 100%;
          background-color: $color-tertiary;
          z-index: 1;
        }

        ul {
          display: none;

          li {
            margin: 2rem 0;

            &::after {
              display: none;
            }
          }
        }
      }
    }

    @media (max-width: 500px) {
      .menu {
        .menu-open {
          li {
            &.item-mobile {
              display: block;
              border-top: solid 1px #8b8b8b;
              padding-top: 1rem;

              &:last-child {
                border: none;
                padding: 0;
              }
            }
          }
        }
      }
    }
  }
}
</style>
