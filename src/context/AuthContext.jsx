import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

/**
 * Provides authentication state (current user, login/logout/updateProfile)
 * to the app. Session is persisted in localStorage so a "remember me" login
 * survives a page reload.
 * @param {{children: React.ReactNode}} props
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = authService.getSession()
    setUser(session)
    setLoading(false)
  }, [])

  /**
   * @param {{email: string, password: string}} credentials
   * @returns {Promise<object>}
   */
  async function login(credentials) {
    const loggedInUser = await authService.login(credentials)
    setUser(loggedInUser)
    return loggedInUser
  }

  async function logout() {
    await authService.logout()
    setUser(null)
  }

  /**
   * @param {object} updates
   * @returns {Promise<object>}
   */
  async function updateProfile(updates) {
    const updated = await authService.updateProfile(user.id, updates)
    setUser(updated)
    return updated
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

/** @returns {{user: object|null, loading: boolean, login: Function, logout: Function, updateProfile: Function, isAuthenticated: boolean}} */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
