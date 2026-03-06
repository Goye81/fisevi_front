<template>
  <div class="PatientsFooter">
    <div class="footerContent">
      <ul class="linkContainer">
        <li>
          <a
            href="https://fisevi.com/aviso-legal/"
            target="_blank"
            class="link"
            >Aviso legal</a
          >
        </li>

        <li>
          <a
            href="https://fisevi.com/proteccion-de-datos/"
            target="_blank"
            class="link"
            >Protección de datos</a
          >
        </li>

        <li>
          <a
            href="https://fisevi.com/cookie-policy/"
            target="_blank"
            class="link"
            >Cookies</a
          >
        </li>
      </ul>
      <span>&copy; {{ currentYear }} FISEVI</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const currentYear = ref(new Date().getFullYear())
</script>

<style lang="scss" scoped>
.PatientsFooter {
  background-color: $color-tertiary;
  color: $color-neutral-lightest;
  font-size: 0.9rem;

  .footerContent {
    @include defaultWidth;
    padding: 1rem;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    user-select: none;

    @media #{$breakpoint-sm-max} {
      flex-direction: column;
    }

    .linkContainer {
      display: flex;
      align-items: center;
      text-align: center;
      gap: 0.5rem;
      list-style: none;
      margin: 0;
      padding-left: 0;

      li {
        border-right: solid 1px $color-neutral-lightest;
        padding-right: 0.5rem;

        &:last-child {
          border-right: none;
        }

        a.link {
          margin-top: 0;
          font-size: 0.9rem;
          cursor: pointer;
          color: $color-neutral-lightest;
          text-decoration: none;
        }
      }
    }
  }
}
</style>
