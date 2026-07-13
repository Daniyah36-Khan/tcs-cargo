import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { useOrders } from '../../context/OrdersContext'
import { StatCard } from '../../components/Card'
import { Card } from '../../components/Card'
import Table from '../../components/Table'
import StatusBadge from '../../components/StatusBadge'
import Spinner from '../../components/Spinner'
import { formatDate } from '../../utils/dateFormatters'

const STATUS_COLORS = {
  Booked: '#0ea5e9',
  'Picked Up': '#8b5cf6',
  'In Transit': '#f2913f',
  'Out for Delivery': '#fb923c',
  Delivered: '#10b981',
}

export default function Dashboard() {
  const { orders, loading } = useOrders()
  const navigate = useNavigate()

  const stats = useMemo(() => {
    const total = orders.length
    const pending = orders.filter((o) => o.status === 'Booked').length
    const inTransit = orders.filter((o) => o.status === 'In Transit' || o.status === 'Picked Up' || o.status === 'Out for Delivery').length
    const delivered = orders.filter((o) => o.status === 'Delivered').length
    return { total, pending, inTransit, delivered }
  }, [orders])

  const trendData = useMemo(() => {
    const days = [...Array(7)].map((_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      return d
    })
    return days.map((d) => {
      const key = d.toDateString()
      const count = orders.filter((o) => new Date(o.createdAt).toDateString() === key).length
      return { day: d.toLocaleDateString('en-GB', { weekday: 'short' }), orders: count }
    })
  }, [orders])

  const statusPie = useMemo(() => {
    const counts = {}
    orders.forEach((o) => { counts[o.status] = (counts[o.status] || 0) + 1 })
    return Object.entries(counts).map(([status, value]) => ({ name: status, value }))
  }, [orders])

  const recentOrders = useMemo(() => [...orders].slice(0, 8), [orders])

  const columns = [
    { key: 'trackingId', header: 'Tracking ID', sortable: true, render: (row) => <span className="font-mono text-xs">{row.trackingId}</span> },
    { key: 'receiverName', header: 'Receiver', sortable: true },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { key: 'createdAt', header: 'Booked', sortable: true, render: (row) => formatDate(row.createdAt) },
  ]

  if (loading) return <Spinner full label="Loading dashboard..." />

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Dashboard</h2>
        <p className="text-sm text-navy-500 dark:text-navy-300">Overview of shipment activity</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Orders" value={stats.total} accent="navy" icon={<BoxIcon />} />
        <StatCard label="Pending" value={stats.pending} accent="sky" icon={<ClockIcon />} />
        <StatCard label="In Transit" value={stats.inTransit} accent="amber" icon={<TruckIcon />} />
        <StatCard label="Delivered" value={stats.delivered} accent="emerald" icon={<CheckIcon />} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-4 font-display text-base font-semibold text-navy-900 dark:text-white">Orders booked — last 7 days</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#64748b" />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="#64748b" />
              <Tooltip cursor={{ fill: '#f1f5f9' }} />
              <Bar dataKey="orders" fill="#ed7a1f" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 font-display text-base font-semibold text-navy-900 dark:text-white">Orders by status</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={statusPie} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {statusPie.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || '#94a3b8'} />
                ))}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-base font-semibold text-navy-900 dark:text-white">Recent orders</h3>
          <button onClick={() => navigate('/orders')} className="text-sm font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400">
            View all →
          </button>
        </div>
        <Table columns={columns} data={recentOrders} pageSize={8} emptyMessage="No orders yet" />
      </Card>
    </div>
  )
}

function BoxIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M3 7l9 4m0 0l9-4m-9 4v10" />
    </svg>
  )
}
function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <circle cx="12" cy="12" r="9" /><path strokeLinecap="round" d="M12 7v5l3 3" />
    </svg>
  )
}
function TruckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h9v6H3zM12 11h4l3 3v0h-7z" /><circle cx="7" cy="17" r="1.4" /><circle cx="16" cy="17" r="1.4" />
    </svg>
  )
}
function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}
