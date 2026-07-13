import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { orderService } from '../services/orderService'

const OrdersContext = createContext(null)

/**
 * Provides global orders state and CRUD operations backed by the mock
 * orderService (localStorage). Loads once on mount.
 * @param {{children: React.ReactNode}} props
 */
export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    const data = await orderService.getAll()
    setOrders(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  /** @param {object} orderData */
  async function createOrder(orderData) {
    const newOrder = await orderService.create(orderData)
    setOrders((prev) => [newOrder, ...prev])
    return newOrder
  }

  /**
   * @param {string} id
   * @param {object} updates
   */
  async function updateOrder(id, updates) {
    const updated = await orderService.update(id, updates)
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)))
    return updated
  }

  /**
   * @param {string} id
   * @param {string} status
   */
  async function updateOrderStatus(id, status) {
    const updated = await orderService.updateStatus(id, status)
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)))
    return updated
  }

  /** @param {string} id */
  async function deleteOrder(id) {
    await orderService.remove(id)
    setOrders((prev) => prev.filter((o) => o.id !== id))
  }

  return (
    <OrdersContext.Provider
      value={{ orders, loading, refresh, createOrder, updateOrder, updateOrderStatus, deleteOrder }}
    >
      {children}
    </OrdersContext.Provider>
  )
}

/** @returns {{orders: object[], loading: boolean, refresh: Function, createOrder: Function, updateOrder: Function, updateOrderStatus: Function, deleteOrder: Function}} */
export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used within OrdersProvider')
  return ctx
}
