<template>
  <div
    class="SideMenu"
    :class="{ opened: store.sharedData.isMenuOpen }"
  >
    <button
      class="menuButton"
      @click="setMenuOpen(true)"
    >
      <icon
        class="bars"
        icon="fa-solid fa-bars"
      />
    </button>
    <button
      class="menuButtonClose"
      @click="setMenuOpen(false)"
    >
      <icon
        class="bars"
        icon="fa-solid fa-times"
      />
    </button>
    <div class="logoContainer">
      <img
        src="@/assets/images/logos/logo.svg"
        alt="IMPaCT"
        @click="openLink(0)"
      />
    </div>
    <div
      class="username"
      @click="authStore.logout()"
    >
      <icon
        class="icon"
        icon="fa-solid fa-power-off"
      />
      <span>{{ authStore.userData.fullName }}</span>
    </div>
    <nav>
      <ul>
        <li
          v-for="(item, index) in MenuItems"
          :key="'link-item' + index"
          :class="{ addSeparator: index === 4, selected: itemSelected === index }"
          @click="openLink(index)"
        >
          <icon
            class="icon"
            :icon="item.icon"
          />
          <span>{{ item.text }}</span>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { goToRoute } from '@/composables/utils'
import { ref, onMounted } from 'vue'
import { useProfessionalStore } from '@/stores/professionalStore'
import { useAuthStore } from '@/stores/authStore'
import router from '@/router'
const store = useProfessionalStore()
const authStore = useAuthStore()

const itemSelected = ref(0)
const MenuItems = ref([
  { text: 'Pacientes', link: 'professional_patients', icon: 'fa-solid fa-user' },
  { text: 'Ejercicios', link: 'professional_exercises', icon: 'fa-solid fa-bolt' },
  { text: 'Programas', link: 'professional_programs', icon: 'fa-solid fa-person-running' },
  { text: 'Consejos', link: 'professional_advices', icon: 'fa-solid fa-lightbulb' },
  ...(authStore.isAdmin
    ? [
        { text: 'Hospitales', link: 'professional_hospital', icon: 'fa-solid fa-house-medical' },
        { text: 'Profesionales', link: 'professional_list', icon: 'far-regular fa-user' },
      ]
    : []),
])

const cleanFilters = () => {
  let filterList = [
    'patient_filters',
    'exercise_filters',
    'program_filters',
    'advice_filters',
    'hospital_filters',
    'professional_filters',
  ]

  filterList
    .filter((_, index) => index !== itemSelected.value)
    .forEach((filterKey) => localStorage.removeItem(filterKey))
}

onMounted(() => {
  const { name } = router.currentRoute.value
  itemSelected.value = Math.max(
    MenuItems.value.findIndex((item) => `${name}`.search(item.link) > -1),
    0
  )
  setMenuOpen(false)
  cleanFilters()
})

const setMenuOpen = (value: boolean) => store.setSharedData('isMenuOpen', value)

const openLink = (index: number) => {
  const item = MenuItems.value[index]
  itemSelected.value = index
  setMenuOpen(false)
  goToRoute(item.link)
  cleanFilters()
}
</script>

<style lang="scss" scoped>
.SideMenu {
  position: fixed;
  z-index: 9;
  width: 250px;
  inset: 0 auto;
  overflow-y: auto;
  color: $color-neutral-lightest;
  background-color: $color-tertiary-dark;
  user-select: none;
  transition: left 500ms;

  .menuButton,
  .menuButtonClose {
    display: none;
    top: 1rem;
    background-color: rgba(0, 0, 0, 0);
    border: 0;
    font-size: 1.7rem;
    color: white;
  }

  .menuButton {
    position: fixed;
    left: 1rem;
    z-index: 0;
  }

  .logoContainer {
    background-color: $color-tertiary-dark;
    position: relative;
    text-align: center;
    padding: 0.5rem 0;
    z-index: 1;

    img {
      height: 2.7rem;
      cursor: pointer;
    }
  }

  .menuButtonClose {
    position: absolute;
    right: 1rem;
    z-index: 2;
  }

  .username {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    align-items: center;
    width: fit-content;
    margin: 1.5rem auto;
    font-size: 0.9rem;
    cursor: pointer;

    &:hover {
      color: $color-primary;
    }
  }

  ul {
    list-style: none;
    padding: 0;

    li {
      display: grid;
      grid-template-columns: 1rem 1fr;
      gap: 0.7rem;
      padding: 1rem;
      cursor: pointer;
      background-color: $color-tertiary-light;

      svg {
        margin: auto;
      }

      &:hover {
        background-color: adjust-color($color-primary-lighter, $alpha: -0.8);
      }

      &.addSeparator {
        margin-top: 0.5rem;
      }

      &.selected {
        color: $color-primary;
      }
    }
  }

  @media #{$breakpoint-md-max} {
    width: 100%;

    &:not(&.opened) {
      left: -100%;

      .menuButton {
        display: block;
      }
    }

    &.opened {
      left: 0;

      .menuButtonClose {
        display: block;
      }
    }
  }
}
</style>
