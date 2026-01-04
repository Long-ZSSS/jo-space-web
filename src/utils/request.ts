import axios from 'axios'

const request = axios.create({
  baseURL: '/api', // Proxy in vite.config.ts expected
  timeout: 5000
})

// Request interceptor
request.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers['Authorization'] = token
  }
  return config
}, error => {
  return Promise.reject(error)
})

// Response interceptor
request.interceptors.response.use(response => {
  const res = response.data
  if (res.code !== 200) {
     // Handle error
     return Promise.reject(new Error(res.msg || 'Error'))
  }
  return res
}, error => {
  return Promise.reject(error)
})

export default request
