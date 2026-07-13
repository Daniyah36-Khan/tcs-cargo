const STORAGE_KEY = 'tcs_tracking_counters'

/**
 * Formats a Date as YYYYMMDD.
 * @param {Date} date
 * @returns {string}
 */
function formatDateKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}${m}${d}`
}

/**
 * Generates the next sequential tracking ID for today, in the format
 * TCS-YYYYMMDD-0001. Counters are persisted per-day in localStorage so
 * numbering resets each day and survives page reloads.
 * @returns {string} tracking id
 */
export function generateTrackingId() {
  const dateKey = formatDateKey(new Date())
  const counters = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  const nextSeq = (counters[dateKey] || 0) + 1
  counters[dateKey] = nextSeq
  localStorage.setItem(STORAGE_KEY, JSON.stringify(counters))
  return `TCS-${dateKey}-${String(nextSeq).padStart(4, '0')}`
}
