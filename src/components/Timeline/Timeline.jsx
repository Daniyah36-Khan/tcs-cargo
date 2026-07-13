import { STATUS_STEPS } from '../../services/orderService'
import { formatDateTime } from '../../utils/dateFormatters'

/**
 * Vertical route-line timeline showing an order's journey through
 * STATUS_STEPS. Completed steps are solid amber with a timestamp;
 * upcoming steps are dimmed. This is the app's signature visual —
 * a dashed "route" line evoking a shipment's physical path.
 * @param {object} props
 * @param {{status: string, timestamp: string}[]} props.history
 * @param {string} props.currentStatus
 */
export default function Timeline({ history, currentStatus }) {
  const currentIndex = STATUS_STEPS.indexOf(currentStatus)

  return (
    <ol className="relative ml-3">
      {STATUS_STEPS.map((step, index) => {
        const entry = history.find((h) => h.status === step)
        const isDone = index <= currentIndex
        const isLast = index === STATUS_STEPS.length - 1
        return (
          <li key={step} className="relative pb-8 pl-8 last:pb-0">
            {!isLast && (
              <span
                className={`absolute left-[5px] top-3 h-full w-0.5 ${index < currentIndex ? 'bg-amber-400' : 'route-line opacity-40'}`}
              />
            )}
            <span
              className={`absolute left-0 top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4
                ${isDone ? 'bg-amber-500 ring-amber-100 dark:ring-amber-500/10' : 'bg-slate-300 ring-slate-50 dark:bg-navy-700 dark:ring-navy-900'}`}
            />
            <div>
              <p className={`text-sm font-semibold ${isDone ? 'text-navy-900 dark:text-white' : 'text-navy-400 dark:text-navy-500'}`}>
                {step}
              </p>
              <p className="text-xs text-navy-400 dark:text-navy-500">
                {entry ? formatDateTime(entry.timestamp) : 'Pending'}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
