import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { useCustomers } from '../../context/CustomersContext'
import Table from '../../components/Table'
import { Card } from '../../components/Card'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import CustomerForm from './CustomerForm'
import { formatDate } from '../../utils/dateFormatters'

export default function Customers() {
  const { customers, loading, createCustomer, updateCustomer, deleteCustomer } = useCustomers()
  const [search, setSearch] = useState('')
  const [formModal, setFormModal] = useState({ open: false, mode: 'create', customer: null })
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [viewTarget, setViewTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return customers.filter((c) =>
      !q || c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
    )
  }, [customers, search])

  async function handleCreateOrEdit(values) {
    setSubmitting(true)
    try {
      if (formModal.mode === 'edit') {
        await updateCustomer(formModal.customer.id, values)
        toast.success('Customer updated')
      } else {
        await createCustomer(values)
        toast.success('Customer added')
      }
      setFormModal({ open: false, mode: 'create', customer: null })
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
      await deleteCustomer(deleteTarget.id)
      toast.success('Customer deleted')
      setDeleteTarget(null)
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email', sortable: true },
    { key: 'phone', header: 'Phone' },
    { key: 'createdAt', header: 'Added', sortable: true, render: (row) => formatDate(row.createdAt) },
    {
      key: 'actions', header: '',
      render: (row) => (
        <div className="flex gap-2">
          <button onClick={() => setViewTarget(row)} className="text-xs font-medium text-navy-600 hover:text-navy-900 dark:text-navy-300 dark:hover:text-white">View</button>
          <button onClick={() => setFormModal({ open: true, mode: 'edit', customer: row })} className="text-xs font-medium text-navy-600 hover:text-navy-900 dark:text-navy-300 dark:hover:text-white">Edit</button>
          <button onClick={() => setDeleteTarget(row)} className="text-xs font-medium text-rose-500 hover:text-rose-700">Delete</button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Customers</h2>
          <p className="text-sm text-navy-500 dark:text-navy-300">Manage sender and receiver contacts</p>
        </div>
        <Button onClick={() => setFormModal({ open: true, mode: 'create', customer: null })}>
          + Add customer
        </Button>
      </div>

      <Card className="p-5">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, phone, or email..."
          className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-navy-700 dark:bg-navy-800 dark:text-white sm:max-w-xs"
        />
        <Table columns={columns} data={filtered} loading={loading} pageSize={6} emptyMessage="No customers match your search" />
      </Card>

      <Modal
        isOpen={formModal.open}
        onClose={() => setFormModal({ open: false, mode: 'create', customer: null })}
        title={formModal.mode === 'edit' ? 'Edit customer' : 'Add customer'}
      >
        <CustomerForm
          initialValues={formModal.customer}
          submitting={submitting}
          submitLabel={formModal.mode === 'edit' ? 'Save changes' : 'Add customer'}
          onCancel={() => setFormModal({ open: false, mode: 'create', customer: null })}
          onSubmit={handleCreateOrEdit}
        />
      </Modal>

      <Modal isOpen={!!viewTarget} onClose={() => setViewTarget(null)} title="Customer details">
        {viewTarget && (
          <dl className="space-y-2 text-sm">
            <div><dt className="text-navy-400">Name</dt><dd className="font-medium text-navy-800 dark:text-white">{viewTarget.name}</dd></div>
            <div><dt className="text-navy-400">Email</dt><dd className="font-medium text-navy-800 dark:text-white">{viewTarget.email}</dd></div>
            <div><dt className="text-navy-400">Phone</dt><dd className="font-medium text-navy-800 dark:text-white">{viewTarget.phone}</dd></div>
            <div><dt className="text-navy-400">Address</dt><dd className="font-medium text-navy-800 dark:text-white">{viewTarget.address}</dd></div>
            <div><dt className="text-navy-400">Customer since</dt><dd className="font-medium text-navy-800 dark:text-white">{formatDate(viewTarget.createdAt)}</dd></div>
          </dl>
        )}
      </Modal>

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete customer?"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" loading={submitting} onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-navy-600 dark:text-navy-300">
          This will permanently remove <strong>{deleteTarget?.name}</strong> from your customers. This action cannot be undone.
        </p>
      </Modal>
    </div>
  )
}
