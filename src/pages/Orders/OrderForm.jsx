import { useState } from 'react'
import { validateOrderForm } from '../../utils/validators'
import Button from '../../components/Button'

const PARCEL_TYPES = ['Documents', 'Electronics', 'Clothing', 'Fragile', 'Machinery Parts', 'Food Items', 'Other']

const EMPTY_ORDER = {
  senderName: '', senderPhone: '', senderAddress: '',
  receiverName: '', receiverPhone: '', receiverAddress: '',
  weight: '', dimensions: '', parcelType: '',
}

/**
 * Shared form for creating and editing orders. Sections: sender, receiver,
 * and parcel details. Calls onSubmit with validated form values.
 * @param {object} props
 * @param {object} [props.initialValues]
 * @param {(values: object) => Promise<void>} props.onSubmit
 * @param {() => void} props.onCancel
 * @param {boolean} [props.submitting]
 * @param {string} [props.submitLabel='Save order']
 */
export default function OrderForm({ initialValues, onSubmit, onCancel, submitting = false, submitLabel = 'Save order' }) {
  const [form, setForm] = useState({ ...EMPTY_ORDER, ...initialValues })
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validateOrderForm(form)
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
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <section>
        <h4 className="mb-3 text-sm font-semibold text-navy-800 dark:text-white">Sender details</h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Full name" field="senderName" placeholder="Ayesha Raza" />
          <Field label="Phone" field="senderPhone" placeholder="0300-1234567" />
          <div className="sm:col-span-2">
            <Field label="Address" field="senderAddress" placeholder="DHA Phase 5, Lahore" />
          </div>
        </div>
      </section>

      <section>
        <h4 className="mb-3 text-sm font-semibold text-navy-800 dark:text-white">Receiver details</h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Full name" field="receiverName" placeholder="Kamran Iqbal" />
          <Field label="Phone" field="receiverPhone" placeholder="0312-5566778" />
          <div className="sm:col-span-2">
            <Field label="Address" field="receiverAddress" placeholder="Johar Town, Lahore" />
          </div>
        </div>
      </section>

      <section>
        <h4 className="mb-3 text-sm font-semibold text-navy-800 dark:text-white">Parcel details</h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Field label="Weight (kg)" field="weight" type="number" placeholder="2.5" />
          <Field label="Dimensions (cm)" field="dimensions" placeholder="30x20x15" />
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">Parcel type</label>
            <select
              value={form.parcelType}
              onChange={(e) => update('parcelType', e.target.value)}
              className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-navy-800 dark:text-white
                ${errors.parcelType ? 'border-rose-400' : 'border-slate-300 dark:border-navy-700'}`}
            >
              <option value="">Select type</option>
              {PARCEL_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.parcelType && <p className="mt-1 text-xs text-rose-500">{errors.parcelType}</p>}
          </div>
        </div>
      </section>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={submitting}>{submitLabel}</Button>
      </div>
    </form>
  )
}
