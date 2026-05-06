export const formatDate = (date, options = {}) => {
  if (!date) return ''
  
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  
  const formats = {
    full: `${year}-${month}-${day}`,
    time: `${hours}:${minutes}`,
    datetime: `${year}-${month}-${day}T${hours}:${minutes}`,
    relative: d.toDateString(),
    iso: d.toISOString()
  }

  return formats[options.format] || formats.datetime
}

export const parseDate = (dateString) => {
  if (!dateString) return null
  try {
    return new Date(dateString)
  } catch {
    return null
  }
}

export default formatDate
