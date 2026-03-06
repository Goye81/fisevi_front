<template>
  <div class="Sessions">
    <h2 v-show="title.length">{{ title }}</h2>
    <span
      v-show="!sessionsByDaysMaxValue"
      class="notFound"
      >No hay datos de sesiones disponibles</span
    >
    <div
      v-show="sessionsByDaysMaxValue"
      class="sessionInfo"
    >
      <div>
        <Chart :options="sesionChartConfig" />
        <span>Número de retos completados por el/la alumno/a durante las últimas 6 semanas.</span>
      </div>
      <div class="progressChartContainer">
        <ProgressChart
          orientation="vertical"
          :items="sessionsByDays"
          :max-value="sessionsByDaysMaxValue"
          :show-avg-value="false"
        />
        <span>Días en los que se ha ejercitado el/la alumno/a durante las últimas 6 semanas.</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Chart } from 'highcharts-vue'
import { getMonday, getMonthAgoDate, nextSunday } from '@/composables/utils'
import barChartOptions from '@/json/charts/chartOptions.json'
import ProgressChart from '@/components/professionals/ProgressChart.vue'

const props = defineProps({
  sessions: { type: Array, default: () => [] },
  title: { type: String, default: '' },
})

const sesionChartConfig = ref({
  ...barChartOptions,
  xAxis: { categories: [], labels: { useHTML: true, style: { fontSize: '0.8em' } } },
  series: [{ data: [] }],
})

const sessionsByDays = ref([
  { label: 'L', value: 0 },
  { label: 'M', value: 0 },
  { label: 'X', value: 0 },
  { label: 'J', value: 0 },
  { label: 'V', value: 0 },
  { label: 'S', value: 0 },
  { label: 'D', value: 0 },
])

const sessionsByDaysMaxValue = computed(() => sessionsByDays.value.reduce((acc, cur) => Math.max(acc, cur.value), 0))
const sessions = computed(() => props.sessions || [])

const getRangeOfDates = (start, end) => {
  const dates = []
  let index = -1
  while (start <= end) {
    const weekMonday = getMonday(start)
    if (dates[index]?.from !== weekMonday) {
      index += 1
      dates[index] = {
        value: 0,
        from: weekMonday,
        to: nextSunday(start),
      }
    } else dates[index].to = nextSunday(start)

    start.setDate(start.getDate() + 1)
  }
  return dates
}

const setSessionChart = (index, session) => {
  sesionChartConfig.value.series[0].data[index] += parseInt(session.total)
}

const setSessionByDays = (session) => {
  const date = new Date(session.date).getDay() - 1
  sessionsByDays.value[date < 0 ? 6 : date].value += parseInt(session.total)
}

onMounted(() => {
  if (!sessions.value.length) return ''
  const dates = getRangeOfDates(getMonthAgoDate(), new Date())
  dates.forEach((item) => {
    sesionChartConfig.value.xAxis.categories = [
      ...sesionChartConfig.value.xAxis.categories,
      `${item.from} /<br> ${item.to}`,
    ]
    sesionChartConfig.value.series[0].data = [...sesionChartConfig.value.series[0].data, 0]
  })

  sessions.value.forEach((session) => {
    const weekMonday = getMonday(session.date)
    const index = dates.findIndex((item) => item.from === weekMonday)
    if (index > -1) {
      setSessionChart(index, session)
      setSessionByDays(session)
    }
  })
})
</script>

<style lang="scss" scoped>
.Sessions {
  width: 100%;
  h2 {
    text-align: center;
  }
  .sessionInfo {
    display: grid;
    grid-template-columns: minmax(auto, 800px) 400px;
    gap: 2rem;
    padding-top: 2rem;
    width: 100%;
    justify-content: space-between;

    div {
      width: 100%;
    }

    :deep(.highcharts-container) {
      width: 100% !important;
    }

    :deep(.highcharts-root) {
      width: 100% !important;
    }

    span {
      display: block;
      padding-top: 1.5rem;
      color: $color-neutral;
    }

    @media #{$breakpoint-lg-max} {
      grid-template-columns: auto;
    }

    :deep(.highcharts-background) {
      fill: none;
    }
  }
}
</style>
