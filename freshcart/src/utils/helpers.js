// get a readable message out of an axios error
export function getErrorMessage(error) {
  const data = error?.response?.data
  if (data?.errors?.msg) return data.errors.msg
  if (data?.message) return data.message
  return error?.message || 'Something went wrong, please try again'
}

export function formatPrice(price = 0) {
  return `${Number(price).toLocaleString('en-US')} EGP`
}

export function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// shorten long product titles for the cards
export function shortTitle(title = '', words = 3) {
  return title.split(' ').slice(0, words).join(' ')
}

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
// egyptian mobile numbers
export const isEgyptPhone = (value) => /^01[0125][0-9]{8}$/.test(value)
