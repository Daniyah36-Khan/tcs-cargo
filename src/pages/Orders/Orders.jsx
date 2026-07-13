import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { useOrders } from '../../context/OrdersContext'
import Table from '../../components/Table'
import { Card } from '../../components/Card'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import OrderForm from './OrderForm'
import { formatDate } from '../../utils/dateFormatters'
import { STATUS_STEPS } from '../../services/orderService'
import { exportOrdersToCSV, exportOrdersToPDF } from '../../utils/exportOrders'

const STATUS_FILTERS = ['All', ...STATUS_STEPS]

export default function Orders() {
  const { orders, loading, createOrder, updateOrder, updateOrderStatus, deleteOrder } = useOrders()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [formModal, setFormModal] = useState({ open: false, mode: 'create', order: null })
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch =
        !search ||
        o.trackingId.toLowerCase().includes(search.toLowerCase()) ||
        o.senderName.toLowerCase().includes(search.toLowerCase()) ||
        o.receiverName.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [orders, search, statusFilter])

  async function handleCreateOrEdit(values) {
    setSubmitting(true)
    try {
      if (formModal.mode === 'edit') {
        await updateOrder(formModal.order.id, values)
        toast.success('Order updated')
      } else {
        await createOrder(values)
        toast.success('Order created')
      }
      setFormModal({ open: false, mode: 'create', order: null })
    } catch (err) {
      toast.error(err.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setSubmitting(true)
    try {
      await deleteOrder(deleteTarget.id)
      toast.success('Order deleted')
      setDeleteTarget(null)
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleStatusChange(order, status) {
    try {
      await updateOrderStatus(order.id, status)
      toast.success(`Marked as ${status}`)
    } catch (err) {
      toast.error(err.message || 'Update failed')
    }
  }

  function handleExportCSV() {
    if (filtered.length === 0) return toast.error('No orders to export')
    exportOrdersToCSV(filtered)
    toast.success('CSV downloaded')
  }

  function handleExportPDF() {
    if (filtered.length === 0) return toast.error('No orders to export')
    exportOrdersToPDF(filtered)
    toast.success('PDF downloaded')
  }

  const columns = [
    { key: 'trackingId', header: 'Tracking ID', sortable: true, render: (row) => <span className="font-mono text-xs">{row.trackingId}</span> },
    { key: 'senderName', header: 'Sender', sortable: true },
    { key: 'receiverName', header: 'Receiver', sortable: true },
    { key: 'parcelType', header: 'Type' },
    { key: 'createdAt', header: 'Booked', sortable: true, render: (row) => formatDate(row.createdAt) },
    {
      key: 'status', header: 'Status',
      render: (row) => (
        <select
          value={row.status}
          onChange={(e) => handleStatusChange(row, e.target.value)}
          className="rounded-md border-0 bg-transparent text-xs focus:outline-none focus:ring-1 focus:ring-amber-400"
        >
          {STATUS_STEPS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      ),
    },
    {
      key: 'actions', header: '',
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => setFormModal({ open: true, mode: 'edit', order: row })}
            className="text-xs font-medium text-navy-600 hover:text-navy-900 dark:text-navy-300 dark:hover:text-white"
          >
            Edit
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="text-xs font-medium text-rose-500 hover:text-rose-700"
          >
            Delete
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Orders</h2>
          <p className="text-sm text-navy-500 dark:text-navy-300">Create, track, and manage shipments</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCSV}>Export CSV</Button>
          <Button variant="outline" size="sm" onClick={handleExportPDF}>Export PDF</Button>
          <Button onClick={() => setFormModal({ open: true, mode: 'create', order: null })}>
            + New order
          </Button>
        </div>
      </div>

      <Card className="p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by tracking ID, sender, or receiver..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-navy-700 dark:bg-navy-800 dark:text-white sm:max-w-xs"
          />
          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors
                  ${statusFilter === s ? 'bg-navy-800 text-white dark:bg-amber-500 dark:text-navy-950' : 'bg-slate-100 text-navy-600 hover:bg-slate-200 dark:bg-navy-800 dark:text-navy-300'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <Table columns={columns} data={filtered} loading={loading} pageSize={6} emptyMessage="No orders match your filters" />
      </Card>

      <Modal
        isOpen={formModal.open}
        onClose={() => setFormModal({ open: false, mode: 'create', order: null })}
        title={formModal.mode === 'edit' ? `Edit order — ${formModal.order?.trackingId}` : 'Create new order'}
        size="lg"
      >
        <OrderForm
          initialValues={formModal.order}
          submitting={submitting}
          submitLabel={formModal.mode === 'edit' ? 'Save changes' : 'Create order'}
          onCancel={() => setFormModal({ open: false, mode: 'create', order: null })}
          onSubmit={handleCreateOrEdit}
        />
      </Modal>

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete order?"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" loading={submitting} onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-navy-600 dark:text-navy-300">
          This will permanently remove order <span className="font-mono">{deleteTarget?.trackingId}</span> for receiver{' '}
          <strong>{deleteTarget?.receiverName}</strong>. This action cannot be undone.
        </p>
      </Modal>
    </div>
  )
}
