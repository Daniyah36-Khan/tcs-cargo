import { storage } from './storage'
import { seedCustomers } from './seedData'

const CUSTOMERS_KEY = 'tcs_customers'

function ensureSeed() {
  const existing = storage.get(CUSTOMERS_KEY, null)
  if (!existing) storage.set(CUSTOMERS_KEY, seedCustomers)
}

function simulate(fn, delay = 500) {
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

export const customerService = {
  /** @returns {Promise<object[]>} */
  getAll() {
    ensureSeed()
    return simulate(() => storage.get(CUSTOMERS_KEY, []))
  },

  /**
   * @param {object} customerData
   * @returns {Promise<object>}
   */
  create(customerData) {
    ensureSeed()
    return simulate(() => {
      const customers = storage.get(CUSTOMERS_KEY, [])
      const newCustomer = {
        id: `c${Date.now()}`,
        ...customerData,
        createdAt: new Date().toISOString(),
      }
      customers.unshift(newCustomer)
      storage.set(CUSTOMERS_KEY, customers)
      return newCustomer
    })
  },

  /**
   * @param {string} id
   * @param {object} updates
   * @returns {Promise<object>}
   */
  update(id, updates) {
    ensureSeed()
    return simulate(() => {
      const customers = storage.get(CUSTOMERS_KEY, [])
      const idx = customers.findIndex((c) => c.id === id)
      if (idx === -1) throw new Error('Customer not found')
      customers[idx] = { ...customers[idx], ...updates }
      storage.set(CUSTOMERS_KEY, customers)
      return customers[idx]
    })
  },

  /**
   * @param {string} id
   * @returns {Promise<boolean>}
   */
  remove(id) {
    ensureSeed()
    return simulate(() => {
      const customers = storage.get(CUSTOMERS_KEY, [])
      storage.set(CUSTOMERS_KEY, customers.filter((c) => c.id !== id))
      return true
    })
  },
}
