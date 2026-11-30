import axios from 'axios'

export const BASE_URL = 'https://ecommerce.routemisr.com/api/v1'

const api = axios.create({ baseURL: BASE_URL })

// attach the token (if the user is logged in) to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.token = token
  }
  return config
})

export default api
