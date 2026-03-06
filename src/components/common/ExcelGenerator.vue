<template>
  <SimpleButton @click="generateExcel"><slot /></SimpleButton>
</template>

<script lang="ts" setup>
import SimpleButton from '@/components/common/SimpleButton.vue'
import { utils, writeFileXLSX } from 'xlsx'
import { ref } from 'vue'
const props = defineProps({
  options: { type: Object, default: () => ({}) },
})

const row = ref(0)
const column = ref(0)
const sheetData = ref([])
const colSizes = ref([])

const generateExcel = () => {
  const { tables, sourceData, fileName, sheetName, merges } = {
    tables: [],
    sourceData: {},
    fileName: 'Report',
    merges: [],
    ...props.options,
  }
  const workbook = utils.book_new()
  let maxCol = 0

  initSheet()
  tables.forEach((table) => {
    writeCell(table.name)
    if (table.header) writeCell(table.header)
    const firstRow = row.value
    table.cells.forEach((cell) => writeTableColumn(sourceData[table.key], cell.key, cell.name, firstRow))
    column.value = 0
    row.value = firstRow + sourceData[table.key].length + 1
    maxCol = Math.max(maxCol, table.cells.length)
  })

  const workSheet = utils.aoa_to_sheet(sheetData.value, {})
  workSheet['!merges'] = merges
  workSheet['!cols'] = colSizes.value

  utils.book_append_sheet(workbook, workSheet, sheetName)
  writeFileXLSX(workbook, `${fileName}.xlsx`)
}

const initSheet = () => {
  row.value = -1
  column.value = 0
  sheetData.value = [[]]
}

const addRow = () => {
  row.value += 1
  sheetData.value[row.value] = [...(sheetData.value[row.value] || [])]
}

const addColumn = (rowInit = 0) => {
  column.value += 1
  row.value = rowInit
}

const writeCell = (content) => {
  addRow()
  sheetData.value[row.value][column.value] = isNaN(content) ? content : +content
  caclMaxWidth()
}

const caclMaxWidth = () => {
  const { merges } = {
    merges: [],
    ...props.options,
  }
  const found = merges.find((merge) => merge.s.r === row.value && merge.s.c === column.value)
  if (found) return ''

  const formatedContent = sheetData.value[row.value][column.value]
  if (!colSizes.value[column.value]) colSizes.value[column.value] = { wch: 0 }
  colSizes.value[column.value] = { wch: Math.max(colSizes.value[column.value].wch, String(formatedContent).length) }
}

const writeTableColumn = (contents, cellKey, header, rowInit) => {
  if (header?.length) writeCell(header)

  if (contents?.length) {
    if (!Array.isArray(contents)) contents = [contents]

    contents.forEach((content) => {
      if (Array.isArray(content[`${cellKey}`])) {
        content[`${cellKey}`].forEach((item) => writeCell(item))
      } else writeCell(content[`${cellKey}`] || content)
    })
  }

  addColumn(rowInit)
}
</script>

<style scoped></style>
