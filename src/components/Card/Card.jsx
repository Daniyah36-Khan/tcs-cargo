/**
 * Generic container card used for grouping content.
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
export function Card({ children, className = '' }) {
  return (
    <div className={`rounded-xl bg-white shadow-card dark:bg-navy-900 dark:shadow-none dark:ring-1 dark:ring-navy-800 ${className}`}>
      {children}
    </div>
  )
}

const ACCENT_CLASSES = {
  navy: 'bg-navy-800 text-white dark:bg-navy-800',
  amber: 'bg-amber-500 text-white',
  emerald: 'bg-emerald-500 text-white',
  rose: 'bg-rose-500 text-white',
  sky: 'bg-sky-500 text-white',
}

/**
 * Stat card showing a label, value, and icon with a colored accent chip.
 * @param {object} props
 * @param {string} props.label
 * @param {string|number} props.value
 * @param {React.ReactNode} [props.icon]
 * @param {'navy'|'amber'|'emerald'|'rose'|'sky'} [props.accent='navy']
 * @param {string} [props.hint]
 */
export function StatCard({ label, value, icon, accent = 'navy', hint }) {
  return (
    <Card className="p-5 flex items-center gap-4">
      {icon && (
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${ACCENT_CLASSES[accent]}`}>
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm text-navy-500 dark:text-navy-300">{label}</p>
        <p className="text-2xl font-display font-bold text-navy-900 dark:text-white">{value}</p>
        {hint && <p className="text-xs text-navy-400 dark:text-navy-400 mt-0.5">{hint}</p>}
      </div>
    </Card>
  )
}
