// src/utils/debounce.js
export const debounce = (func, wait = 300) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), wait)
  }
}

export const lodashDebounce = (func, wait = 300, immediate = false) => {
  let timeoutId
  return (...args) => {
    if (immediate && !timeoutId) {
      func(...args)
    }
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      func(...args)
    }, wait)
  }
}

export const throttle = (func, limit = 300) => {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export default debounce
