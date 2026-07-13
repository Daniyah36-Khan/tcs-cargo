import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { customerService } from '../services/customerService'

const CustomersContext = createContext(null)

/**
 * Provides global customers state and CRUD operations backed by the mock
 * customerService (localStorage). Loads once on mount.
 * @param {{children: React.ReactNode}} props
 */
export function CustomersProvider({ children }) {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    const data = await customerService.getAll()
    setCustomers(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  /** @param {object} customerData */
  async function createCustomer(customerData) {
    const newCustomer = await customerService.create(customerData)
    setCustomers((prev) => [newCustomer, ...prev])
    return newCustomer
  }

  /**
   * @param {string} id
   * @param {object} updates
   */
  async function updateCustomer(id, updates) {
    const updated = await customerService.update(id, updates)
    setCustomers((prev) => prev.map((c) => (c.id === id ? updated : c)))
    return updated
  }

  /** @param {string} id */
  async function deleteCustomer(id) {
    await customerService.remove(id)
    setCustomers((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <CustomersContext.Provider
      value={{ customers, loading, refresh, createCustomer, updateCustomer, deleteCustomer }}
    >
      {children}
    </CustomersContext.Provider>
  )
}

/** @returns {{customers: object[], loading: boolean, refresh: Function, createCustomer: Function, updateCustomer: Function, deleteCustomer: Function}} */
export function useCustomers() {
  const ctx = useContext(CustomersContext)
  if (!ctx) throw new Error('useCustomers must be used within CustomersProvider')
  return ctx
}
