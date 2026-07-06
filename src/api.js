import axios from 'axios'

// While developing locally, this points at your Spring Boot app.
// After deploying the backend (Render/Railway), set VITE_API_URL
// as an environment variable in Vercel to the live backend URL.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_URL,
})

export default api
