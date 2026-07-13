import { storage } from './storage'

const USERS_KEY = 'tcs_users'
const SESSION_KEY = 'tcs_session'

const DEFAULT_USER = {
  id: 'u1',
  name: 'Fahad Malik',
  email: 'admin@tcs.com',
  password: 'admin123',
  phone: '0300-0000000',
  avatar: '',
}

function ensureSeedUser() {
  const users = storage.get(USERS_KEY, null)
  if (!users) storage.set(USERS_KEY, [DEFAULT_USER])
}

/**
 * Simulates an async API call.
 * @template T
 * @param {() => T} fn
 * @param {number} delay
 * @returns {Promise<T>}
 */
function simulate(fn, delay = 600) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(fn())
      } catch (err) {
        reject(err)
      }
    }, delay)
  })
}

export const authService = {
  /**
   * @param {{email: string, password: string}} credentials
   * @returns {Promise<object>}
   */
  login({ email, password }) {
    ensureSeedUser()
    return simulate(() => {
      const users = storage.get(USERS_KEY, [])
      const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
      if (!user || user.password !== password) {
        throw new Error('Invalid email or password')
      }
      const { password: _pw, ...safeUser } = user
      storage.set(SESSION_KEY, safeUser)
      return safeUser
    })
  },

  logout() {
    return simulate(() => {
      storage.remove(SESSION_KEY)
      return true
    }, 200)
  },

  /** @returns {object|null} */
  getSession() {
    return storage.get(SESSION_KEY, null)
  },

  /**
   * @param {string} userId
   * @param {object} updates
   * @returns {Promise<object>}
   */
  updateProfile(userId, updates) {
    ensureSeedUser()
    return simulate(() => {
      const users = storage.get(USERS_KEY, [])
      const idx = users.findIndex((u) => u.id === userId)
      if (idx === -1) throw new Error('User not found')
      users[idx] = { ...users[idx], ...updates }
      storage.set(USERS_KEY, users)
      const { password: _pw, ...safeUser } = users[idx]
      storage.set(SESSION_KEY, safeUser)
      return safeUser
    })
  },
}
