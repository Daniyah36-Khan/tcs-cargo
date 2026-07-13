import { storage } from './storage'
import { seedOrders, STATUS_STEPS } from './seedData'
import { generateTrackingId } from '../utils/trackingId'

const ORDERS_KEY = 'tcs_orders'

function ensureSeed() {
  const existing = storage.get(ORDERS_KEY, null)
  if (!existing) storage.set(ORDERS_KEY, seedOrders)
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

export { STATUS_STEPS }

export const orderService = {
  /** @returns {Promise<object[]>} */
  getAll() {
    ensureSeed()
    return simulate(() => storage.get(ORDERS_KEY, []))
  },

  /**
   * @param {string} trackingId
   * @returns {Promise<object|null>}
   */
  getByTrackingId(trackingId) {
    ensureSeed()
    return simulate(() => {
      const orders = storage.get(ORDERS_KEY, [])
      return orders.find((o) => o.trackingId.toLowerCase() === trackingId.toLowerCase().trim()) || null
    })
  },

  /**
   * @param {object} orderData
   * @returns {Promise<object>}
   */
  create(orderData) {
    ensureSeed()
    return simulate(() => {
      const orders = storage.get(ORDERS_KEY, [])
      const newOrder = {
        id: `o${Date.now()}`,
        trackingId: generateTrackingId(),
        ...orderData,
        status: 'Booked',
        createdAt: new Date().toISOString(),
        history: [{ status: 'Booked', timestamp: new Date().toISOString() }],
      }
      orders.unshift(newOrder)
      storage.set(ORDERS_KEY, orders)
      return newOrder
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
      const orders = storage.get(ORDERS_KEY, [])
      const idx = orders.findIndex((o) => o.id === id)
      if (idx === -1) throw new Error('Order not found')
      orders[idx] = { ...orders[idx], ...updates }
      storage.set(ORDERS_KEY, orders)
      return orders[idx]
    })
  },

  /**
   * Advances an order to a specific status, appending to history if new.
   * @param {string} id
   * @param {string} status
   * @returns {Promise<object>}
   */
  updateStatus(id, status) {
    ensureSeed()
    return simulate(() => {
      const orders = storage.get(ORDERS_KEY, [])
      const idx = orders.findIndex((o) => o.id === id)
      if (idx === -1) throw new Error('Order not found')
      const order = orders[idx]
      const already = order.history.some((h) => h.status === status)
      const updatedHistory = already
        ? order.history
        : [...order.history, { status, timestamp: new Date().toISOString() }]
      orders[idx] = { ...order, status, history: updatedHistory }
      storage.set(ORDERS_KEY, orders)
      return orders[idx]
    })
  },

  /**
   * @param {string} id
   * @returns {Promise<boolean>}
   */
  remove(id) {
    ensureSeed()
    return simulate(() => {
      const orders = storage.get(ORDERS_KEY, [])
      storage.set(ORDERS_KEY, orders.filter((o) => o.id !== id))
      return true
    })
  },
}
