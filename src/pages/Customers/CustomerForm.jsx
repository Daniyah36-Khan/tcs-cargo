import { useState } from 'react'
import { validateCustomerForm } from '../../utils/validators'
import Button from '../../components/Button'

const EMPTY_CUSTOMER = { name: '', email: '', phone: '', address: '' }

/**
 * Shared form for creating and editing customers.
 * @param {object} props
 * @param {object} [props.initialValues]
 * @param {(values: object) => Promise<void>} props.onSubmit
 * @param {() => void} props.onCancel
 * @param {boolean} [props.submitting]
 * @param {string} [props.submitLabel='Save customer']
 */
export default function CustomerForm({ initialValues, onSubmit, onCancel, submitting = false, submitLabel = 'Save customer' }) {
  const [form, setForm] = useState({ ...EMPTY_CUSTOMER, ...initialValues })
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validateCustomerForm(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    await onSubmit(form)
  }

  function Field({ label, field, type = 'text', placeholder }) {
    return (
      <div>
        <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">{label}</label>
        <input
          type={type}
          value={form[field]}
          onChange={(e) => update(field, e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-navy-800 dark:text-white
            ${errors[field] ? 'border-rose-400' : 'border-slate-300 dark:border-navy-700'}`}
        />
        {errors[field] && <p className="mt-1 text-xs text-rose-500">{errors[field]}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <Field label="Full name" field="name" placeholder="Ayesha Raza" />
      <Field label="Email" field="email" type="email" placeholder="ayesha@example.com" />
      <Field label="Phone" field="phone" placeholder="0300-1234567" />
      <Field label="Address" field="address" placeholder="DHA Phase 5, Lahore" />
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={submitting}>{submitLabel}</Button>
      </div>
    </form>
  )
}
