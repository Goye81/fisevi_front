import { IMAGE64 } from '@/mocks/resources/image'
import { PDF64 } from '@/mocks/resources/pdf'

function base64ToFile(base64File: string, filename = 'file'): File | null {
  if (!base64File) return null

  const arr = base64File.split(',')
  const mime = arr[0].match(/:(.*?);/)![1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)

  while (n--) u8arr[n] = bstr.charCodeAt(n)

  return new File([u8arr], filename, { type: mime })
}

function base64toBlob(base64: string, contentType = '', sliceSize = 512) {
  try {
    const byteCharacters = atob(base64)
    const byteArrays = []

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      const slice = byteCharacters.slice(offset, offset + sliceSize)

      const byteNumbers = new Array(slice.length)
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i)
      }

      const byteArray = new Uint8Array(byteNumbers)
      byteArrays.push(byteArray)
    }

    return new Blob(byteArrays, { type: contentType })
  } catch (error) {
    console.error(error)
    return null
  }
}

export default (server: any) => {
  server.get('/files/:id', (schema: any, request: any) => {
    if (Number(request.params.id) === 1) return base64toBlob(IMAGE64)
    return base64ToFile(PDF64)
  })
}
