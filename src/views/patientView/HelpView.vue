<template>
  <div
    class="HelpView"
    :class="{ menuOpened: isMenuOpen }"
  >
    <div class="HelpViewHeader">
      <h1>
        <span><icon icon="far-regular fa-circle-question" /> Ayuda <span class="hideOnMd">de la aplicación</span></span>
        <icon
          v-show="!isMenuOpen"
          class="icon-menu icon-open"
          icon="fa-list-ul"
          @click="isMenuOpen = true"
        />
        <icon
          v-show="isMenuOpen"
          class="icon-menu icon-close"
          icon="fa-times"
          @click="isMenuOpen = false"
        />
      </h1>
    </div>
    <div class="HelpViewContent">
      <div class="menu-container">
        <HelpMenu
          v-model="isMenuOpen"
          :help="helpContent"
          @click="showDetails"
        />
      </div>
      <div class="help-container">
        <p
          id="subMenuData-1"
          class="help-title"
        >
          {{ currentContent.title }}
        </p>
        <div
          v-for="(submenu, index) in currentContent.submenu"
          :key="'submenuData_' + index"
          class="help-content"
        >
          <p
            :id="'subMenuData' + index"
            class="help-subtitle"
          >
            {{ submenu.title }}
          </p>
          <div
            class="help-content"
            v-html="submenu.content"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import HelpMenu from '@/components/patients/HelpMenu.vue'
import { onMounted, ref } from 'vue'
import gymImage from '@/assets/images/gym/gym.svg'
import headerImage from '@/assets/images/help/header.png'
import menuImage from '@/assets/images/help/menu.png'
import programImage from '@/assets/images/help/programas.png'
import adviseImage from '@/assets/images/help/consejos.png'
import userImage from '@/assets/images/help/usuario.png'
import achievementsImage from '@/assets/images/help/logros.png'
import profileImage from '@/assets/images/help/perfil.png'
import marchImage from '@/assets/images/help/marcha.png'
import noMarchImage from '@/assets/images/help/nomarcha.png'

const isMenuOpen = ref(false)

const description1 =
  'La primera vez que entras en la aplicación \<b>IMPaCT</b> debes completar tu perfil, estableciendo ' +
  'la que quieres que sea tu contraseña en esta aplicación y si lo deseas escogiendo un avatar ' +
  'de tu gusto.\<br/><br/>' +
  'Si más adelante deseas cambiar cualquiera de estas dos cosas, deberás ir a \<b>Mi perfil</b> y allí ' +
  'pulsar el botón “Editar perfil”. '
const description2 =
  'Para iniciar sesión debes escribir tu dirección de email y la contraseña que escogiste ' +
  'cuando entraste por primera vez en la aplicación \<b>IMPaCT</b>. Si no recuerdas tu contraseña, ' +
  'haz clic en la opción “Olvidé mi contraseña”. '
const description3 = 'En la parte superior de la aplicación se muestra el menú de la aplicación: '
const description4 =
  'Si estás navegando por el móvil verás tres rayas en la esquina superior derecha. Debes ' +
  'hacer clic allí para ver el menú de la aplicación: '
const description5 =
  'La página de programas muestra qué programa de la aplicación \<b>IMPaCT</b> estás haciendo ' +
  'actualmente. Si ya has realizado algún otro programa \<b>IMPaCT</b> con anterioridad, también se ' +
  'mostrará aquí: '
const description6 =
  'Tu objetivo en \<b>IMPaCT</b> es ejercitarte semanalmente y para ello debes pulsar el botón ' +
  '“Entrar” del programa que está en marcha.\<br/><br/> ' +
  'Si el programa incluye la opción “Material necesario”, no olvides consultarlo para saber lo ' +
  'que necesitas.\<br/><br/>' +
  'Dispones de más información sobre los programas en el apartado \<b>Programas IMPaCT</b> de ' +
  'esta ayuda. '
const description7 =
  'En la página de Consejos y recomendaciones dispones de algunos consejos nutricionales y ' +
  'de algunas recomendaciones de actividad física: '
const description8 =
  'La página de ayuda de la aplicación \<b>IMPaCT</b> es esta que estás viendo ahora mismo.\<br/><br/> ' +
  'Aquí puedes informarte sobre el funcionamiento básico de la aplicación. Si tras leer esta ' +
  'información sigues teniendo alguna duda, puedes preguntar a tus padres o a tu profesional ' +
  'de referencia.'
const description9 =
  'Si haces clic en el círculo de la esquina superior derecha de la aplicación \<b>IMPaCT</b> verás el ' +
  'área de usuario: '
const description10 =
  'En la página de logros verás los puntos, niveles y medallas que has conseguido hasta ahora ' +
  'en \<b>IMPaCT</b>,  así como otras medallas que puedes obtener si te ejercitas con la suficiente ' +
  'constancias, dedicación e intensidad.\<br/><br/> ' +
  'Si haces clic sobre una medalla, sabrás lo que hay que hacer para conseguirla:'
const description11 =
  'En esta página se muestran los datos de tu perfil así como algunas gráficas sobres las ' +
  'sesiones que has realizado hasta ahora en la aplicación \<b>IMPaCT</b>: '
const description12 =
  'Si quieres cambiar tu contraseña de acceso a la aplicación o personalizar tu avatar, debes ' +
  'pulsar el botón “Editar perfil”.\<br/><br/> ' +
  'Tu nombre, apellidos, dirección de email y edad no los puedes cambiar. Si hay alguna errata ' +
  'en esos datos deberás decírselo a tus padres o ponerte en contacto con tu profesional de ' +
  'referencia.'
const description13 =
  'Para salir de \<b>IMPaCT</b> basta con que cierres la pestaña del navegador o el propio ' +
  'navegador.\<br/><br/> ' +
  'Si haces clic en “Salir”, cerrarás tu sesión actual y volverás a la página de inicio donde para ' +
  'volver a entrar es necesario escribir tu dirección de email y tu contraseña. Utiliza esta ' +
  'opción si por algún motivo quieres cerrar la sesión en ese dispositivo.'
const description14 =
  'Tu objetivo en \<b>IMPaCT</b> es ejercitarte semanalmente y para ello debes pulsar el botón ' +
  '“Entrar” del programa que está en marcha. Al hacerlo verás el nivel en el que estás ' +
  '(inicialmente el nivel 1), el número total de niveles de los que consta el programa y el botón ' +
  '“Iniciar reto”: '
const description15 =
  'Ejercítate semanalmente completando lo mejor posible los retos que se te presentan y poco ' +
  'a poco irás acercándote a tu objetivo, la copa final del programa. ¡Ánimo! ' +
  'Por el camino irás obteniendo puntos, superando niveles y logrando medallas. Puedes ' +
  'consultar tus logros en todo momento en la opción \<b>Mis logros</b> del área de usuario (esquina ' +
  'superior derecha de la aplicación).'
const description16 =
  'Cuando ya has finalizado un programa o tu profesional de referencia lo ha marcado como ' +
  'cerrado puedes ver el índice del programa, con todos los niveles, los retos y los ejercicios ' +
  'de los que consta: '
const description17 =
  'Puedes hacer clic sobre cualquier ejercicio y ¡seguir ejercitándote a tu ritmo y con total ' +
  'libertad!\<br/><br/> ' +
  'Los programas \<b>IMPaCT</b> que no están en marcha ya no dan puntos ni medallas.'

const helpContent = [
  {
    title: 'Entrar en la aplicación',
    submenu: [
      {
        title: 'Completar el perfil',
        content: `<p>${description1}</p>`,
      },
      {
        title: 'Iniciar sesión',
        content: `<p>${description2}</p><div style="display:grid"><img src="${gymImage}" alt=" " style="width:240px;height:200px;margin:auto;"></div>`,
      },
    ],
  },
  {
    title: 'Menú de la aplicación',
    submenu: [
      {
        title: '',
        content: `<p>${description3}</p><img src="${headerImage}" alt=" "><p>${description4}</p><div style="display:grid"><img src="${menuImage}" alt=" " style="width:140px;height:120px;margin:auto;"></div>`,
      },
      {
        title: 'Programas',
        content: `<p>${description5}</p><img src="${programImage}" alt=" "><p>${description6}</p>`,
      },
      {
        title: 'Consejos',
        content: `<p>${description7}</p><img src="${adviseImage}" alt=" ">`,
      },
      {
        title: 'Ayuda',
        content: `<p>${description8}</p>`,
      },
    ],
  },
  {
    title: 'Área de usuario',
    submenu: [
      {
        title: '',
        content: `<p>${description9}</p><div style="display:grid"><img src="${userImage}" alt=" " style="width:220px;height:170px;margin:auto;"></div>`,
      },
      {
        title: 'Mis logros',
        content: `<p>${description10}</p><img src="${achievementsImage}" alt=" ">`,
      },
      {
        title: 'Mi perfil',
        content: `<p>${description11}</p><img src="${profileImage}" alt=" "><p>${description12}</p>`,
      },
      {
        title: 'Salir',
        content: `<p>${description13}</p>`,
      },
    ],
  },
  {
    title: 'Programas IMPaCT',
    submenu: [
      {
        title: 'Cuando están en marcha',
        content: `<p>${description14}</p><img src="${marchImage}" alt=" "><p>${description15}</p>`,
      },
      {
        title: 'Cuando no están en marcha',
        content: `<p>${description16}</p><img src="${noMarchImage}" alt=" "><p>${description17}</p>`,
      },
    ],
  },
]

const currentContent = ref({ title: '', submenu: [] })

const showDetails = (data) => {
  const [itemIndex, subMenuIndex] = data
  currentContent.value = helpContent[itemIndex]
  if (subMenuIndex === null) return

  document.getElementById(`subMenuData${subMenuIndex}`).scrollIntoView({
    behavior: 'smooth',
  })
}

onMounted(() => {
  showDetails([0, null])
})
</script>

<style lang="scss" scoped>
.HelpView {
  display: grid;
  //grid-template-rows: 6rem calc(100vh - 13.5rem);

  .HelpViewHeader {
    width: 100%;
    max-width: 1400px;
    margin: auto;
    color: $color-primary;
    padding: 2rem 1rem;

    h1 {
      margin: 0;
      line-height: normal;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .icon-menu {
        display: none;
      }
    }
  }

  .HelpViewContent {
    display: grid;
    grid-template-columns: 1fr 3fr;
    position: relative;
    height: 690px;
  }

  .help-container {
    padding: 1rem 2rem;
    overflow: auto;

    p {
      margin: 0;
    }

    .help-title {
      font-size: 1.8rem;
      font-weight: bold;
      margin-bottom: 1.5rem;
      color: $color-tertiary-darker;
    }

    .help-subtitle {
      font-weight: bold;
      font-size: 1.1rem;
      color: $color-tertiary-light;
      margin-top: 1.5rem;
    }

    .help-content {
      max-width: 700px;
      color: $color-tertiary-lighter;

      :deep(img) {
        width: 100%;
      }
    }
  }

  .icon-open {
    color: $color-tertiary;
  }

  .icon-close {
    color: $color-danger-dark;
  }

  @media (max-width: $md + 'px') {
    .HelpViewHeader {
      padding: 1rem;

      h1 .icon-menu {
        display: block;
      }
    }

    .hideOnMd {
      display: none;
    }

    .HelpViewContent {
      grid-template-columns: auto;
      height: auto;

      .help-container {
        padding: 2rem 0;

        p {
          padding: 0 2rem;
        }

        .help-content {
          max-width: 100%;

          :deep(p) {
            padding: 0 2rem;
          }

          :deep(img) {
            margin: 1rem auto;
          }
        }
      }
    }
  }

  @media (max-width: 580px) {
    grid-template-rows: 6rem calc(100vh - 15.5rem);
  }

  @media (max-width: 440px) {
    grid-template-rows: 6rem calc(100vh - 17rem);
  }
}
</style>
