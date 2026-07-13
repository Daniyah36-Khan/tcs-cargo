import { useState } from 'react'
import { orderService } from '../../services/orderService'
import { Card } from '../../components/Card'
import Button from '../../components/Button'
import Spinner from '../../components/Spinner'
import StatusBadge from '../../components/StatusBadge'
import Timeline from '../../components/Timeline'
import { formatDate } from '../../utils/dateFormatters'

export default function Tracking() {
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  async function handleSearch(e) {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setSearched(true)
    const result = await orderService.getByTrackingId(query)
    setOrder(result)
    setLoading(false)
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Track a shipment</h2>
        <p className="text-sm text-navy-500 dark:text-navy-300">Enter a tracking ID to see live status and history</p>
      </div>

      <Card className="p-5">
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. TCS-20260710-0001"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
          />
          <Button type="submit" loading={loading}>Track</Button>
        </form>
      </Card>

      {loading && <Spinner full label="Searching..." />}

      {!loading && searched && !order && (
        <Card className="p-8 text-center">
          <p className="text-navy-500 dark:text-navy-300">No shipment found for that tracking ID. Double-check and try again.</p>
        </Card>
      )}

      {!loading && order && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-sm text-navy-400 dark:text-navy-400">{order.trackingId}</p>
                <p className="text-xs text-navy-400 dark:text-navy-500">Booked {formatDate(order.createdAt)}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>
            <Timeline history={order.history} currentStatus={order.status} />
          </Card>

          <div className="space-y-4">
            <Card className="p-5">
              <h4 className="mb-2 text-sm font-semibold text-navy-800 dark:text-white">Sender</h4>
              <p className="text-sm text-navy-700 dark:text-slate-200">{order.senderName}</p>
              <p className="text-xs text-navy-400 dark:text-navy-400">{order.senderPhone}</p>
              <p className="text-xs text-navy-400 dark:text-navy-400">{order.senderAddress}</p>
            </Card>
            <Card className="p-5">
              <h4 className="mb-2 text-sm font-semibold text-navy-800 dark:text-white">Receiver</h4>
              <p className="text-sm text-navy-700 dark:text-slate-200">{order.receiverName}</p>
              <p className="text-xs text-navy-400 dark:text-navy-400">{order.receiverPhone}</p>
              <p className="text-xs text-navy-400 dark:text-navy-400">{order.receiverAddress}</p>
            </Card>
            <Card className="p-5">
              <h4 className="mb-2 text-sm font-semibold text-navy-800 dark:text-white">Parcel</h4>
              <p className="text-sm text-navy-700 dark:text-slate-200">{order.parcelType}</p>
              <p className="text-xs text-navy-400 dark:text-navy-400">{order.weight} kg · {order.dimensions} cm</p>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
