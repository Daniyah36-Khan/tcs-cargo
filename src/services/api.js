import axios from 'axios'

/**
 * Pre-configured Axios instance. Not used by the mock services (which read
 * and write localStorage directly), but kept as the seam for swapping in a
 * real backend later: replace the localStorage calls in orderService.js /
 * customerService.js / authService.js with calls through this instance.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.tcs-cargo.example.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})
