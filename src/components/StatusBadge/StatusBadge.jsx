const STATUS_STYLES = {
  Booked: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  'Picked Up': 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  'In Transit': 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  'Out for Delivery': 'bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
  Delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  Pending: 'bg-slate-200 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300',
}

const DOT_STYLES = {
  Booked: 'bg-sky-500',
  'Picked Up': 'bg-violet-500',
  'In Transit': 'bg-amber-500',
  'Out for Delivery': 'bg-orange-500',
  Delivered: 'bg-emerald-500',
  Pending: 'bg-slate-500',
}

/**
 * Colored pill badge for an order status, consistent across Dashboard,
 * Orders, and Tracking.
 * @param {object} props
 * @param {string} props.status
 */
export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending
  const dot = DOT_STYLES[status] || DOT_STYLES.Pending
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${style}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  )
}
