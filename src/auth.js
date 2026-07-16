import { ref } from 'vue'

const AUTH_STORAGE_KEY = 'nomash-library-authenticated'
const DEMO_USERNAME = 'member'
const DEMO_PASSWORD = 'Library123!'

// Course demo authentication only. This is not suitable for production use.
const getStoredAuthState = () => {
  if (typeof window === 'undefined') return false
  return window.sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true'
}

export const isAuthenticated = ref(getStoredAuthState())

export const login = (username, password) => {
  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    isAuthenticated.value = true

    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(AUTH_STORAGE_KEY, 'true')
    }

    return true
  }

  return false
}

export const logout = () => {
  isAuthenticated.value = false

  if (typeof window !== 'undefined') {
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY)
  }
}
