export const isToday = (date: Date) => {
  const now = new Date()
  return now.getDate() === new Date(date).getDate()
}

const DEFAULT_OPTIONS = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
}

export const getDateFormatted = (date = '', locale = 'es', options: Record<string, string> = DEFAULT_OPTIONS) => {
  const formattedDate = Intl.DateTimeFormat(locale, options as any).format(new Date(date))

  return `${formattedDate}`
}

export const isAPastDate = (date: Date) => {
  const diff = new Date().getTime() - date.getTime()

  return diff > 0
}

export const getDiffInDays = (date1: Date, date2: Date) => {
  const diff = new Date(date1).getTime() - new Date(date2).getTime()
  return Math.abs(Math.ceil(diff / (1000 * 3600 * 24)))
}
