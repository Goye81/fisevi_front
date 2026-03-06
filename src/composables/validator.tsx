export function validateForm(data, rules) {
  let message = ''
  let objKey = ''
  const fns = {
    required,
    min,
    max,
    sameAs,
    type,
    validURL,
  }
  Object.keys(rules).some((key) =>
    Object.keys(rules[key]).some((validation) => {
      if (!fns[validation](data, key, rules[key][validation].value)) {
        message = rules[key][validation].message || `Ha ocurrido un error ${key}:${validation}`
        objKey = key
        return true
      }
      return false
    })
  )
  return [message, objKey]
}
export function validateAllForm(data, rules) {
  let message = []
  const fns = {
    required,
    min,
    max,
    sameAs,
    type,
    validURL,
  }
  Object.keys(rules).forEach((key) =>
    Object.keys(rules[key]).forEach((validation) => {
      if (!fns[validation](data, key, rules[key][validation].value)) {
        message = [...message, [key, rules[key][validation].message || `Ha ocurrido un error ${key}:${validation}`]]
      }
    })
  )
  return message
}
export function required(data, key, value) {
  return !!data[key] === value
}
export function min(data, key, value) {
  if (!data[key]) return false
  if (typeof data[key] === 'string') return data[key].replace(/\s+/g, '').length >= value
  return (isNaN(data[key]) ? data[key].length : data[key]) >= value
}
export function max(data, key, value) {
  if (!data[key]) return false
  return (isNaN(data[key]) ? data[key].length : data[key]) <= value
}
export function sameAs(data, key, value) {
  return data[key] === data[value]
}
export function type(data, key, value) {
  if (value === 'date') return validDate(data[key])
  if (value === 'email') return validEmail(data[key])
  return true
}
export function validDate(date) {
  if (!date) return false
  if (typeof date === 'object' && date.getFullYear()) return true
  return date && date.length && !isNaN(parseInt(`${new Date(date).getTime()}`, 10))
}
export function validEmail(email) {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    )
}
export function validURL(url) {
  return url.match(/(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)/g)
}
