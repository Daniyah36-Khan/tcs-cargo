/**
 * Loading spinner. Use `full` to center it in a full-height container,
 * useful for page-level loading states.
 * @param {object} props
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.full=false]
 * @param {string} [props.label]
 */
export default function Spinner({ size = 'md', full = false, label }) {
  const sizeClasses = { sm: 'h-4 w-4 border-2', md: 'h-8 w-8 border-2', lg: 'h-12 w-12 border-[3px]' }
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`animate-spin rounded-full border-navy-200 border-t-amber-500 dark:border-navy-700 dark:border-t-amber-400 ${sizeClasses[size]}`} />
      {label && <p className="text-sm text-navy-500 dark:text-navy-300">{label}</p>}
    </div>
  )
  if (full) {
    return <div className="flex min-h-[200px] w-full items-center justify-center py-12">{spinner}</div>
  }
  return spinner
}
