const VARIANT_CLASSES = {
  primary: 'bg-navy-800 text-white hover:bg-navy-700 focus-visible:ring-navy-500 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-navy-950',
  secondary: 'bg-slate-200 text-navy-800 hover:bg-slate-300 focus-visible:ring-slate-400 dark:bg-navy-800 dark:text-slate-100 dark:hover:bg-navy-700',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500',
  outline: 'border border-navy-300 text-navy-800 hover:bg-navy-50 focus-visible:ring-navy-400 dark:border-navy-600 dark:text-slate-100 dark:hover:bg-navy-800',
}

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
}

/**
 * Reusable button with variant and size support.
 * @param {object} props
 * @param {'primary'|'secondary'|'danger'|'outline'} [props.variant='primary']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.loading=false]
 * @param {boolean} [props.disabled=false]
 * @param {React.ReactNode} [props.icon]
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {(e: React.MouseEvent) => void} [props.onClick]
 * @param {'button'|'submit'|'reset'} [props.type='button']
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  children,
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-950
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {!loading && icon}
      {children}
    </button>
  )
}
