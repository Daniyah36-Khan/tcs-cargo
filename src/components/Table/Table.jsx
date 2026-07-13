import { useMemo, useState } from 'react'
import Spinner from '../Spinner'

/**
 * @typedef {object} Column
 * @property {string} key
 * @property {string} header
 * @property {boolean} [sortable]
 * @property {(row: object) => React.ReactNode} [render]
 */

/**
 * Reusable data table with client-side sorting and pagination. Search is
 * expected to be handled by the parent (pass already-filtered `data`) so
 * each page can define its own search fields; this keeps the component
 * generic across Orders and Customers.
 * @param {object} props
 * @param {Column[]} props.columns
 * @param {object[]} props.data
 * @param {boolean} [props.loading]
 * @param {number} [props.pageSize=5]
 * @param {string} [props.emptyMessage='No records found']
 * @param {(row: object) => string} [props.rowKey]
 */
export default function Table({ columns, data, loading = false, pageSize = 5, emptyMessage = 'No records found', rowKey }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)

  const sorted = useMemo(() => {
    if (!sortKey) return data
    const copy = [...data]
    copy.sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (av === bv) return 0
      const result = av > bv ? 1 : -1
      return sortDir === 'asc' ? result : -result
    })
    return copy
  }, [data, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const pageData = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  function handleSort(col) {
    if (!col.sortable) return
    if (sortKey === col.key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(col.key)
      setSortDir('asc')
    }
    setPage(1)
  }

  return (
    <div>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-navy-800">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col)}
                  className={`whitespace-nowrap px-4 py-3 font-semibold text-navy-500 dark:text-navy-300 ${col.sortable ? 'cursor-pointer select-none hover:text-navy-800 dark:hover:text-white' : ''}`}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.header}
                    {col.sortable && sortKey === col.key && (
                      <span className="text-amber-500">{sortDir === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="py-10 text-center">
                  <Spinner label="Loading..." />
                </td>
              </tr>
            ) : pageData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-10 text-center text-navy-400 dark:text-navy-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageData.map((row) => (
                <tr
                  key={rowKey ? rowKey(row) : row.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-navy-800/60 dark:hover:bg-navy-800/40"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="whitespace-nowrap px-4 py-3 text-navy-700 dark:text-slate-200">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!loading && sorted.length > 0 && (
        <div className="flex items-center justify-between border-t border-slate-100 px-1 pt-3 dark:border-navy-800">
          <p className="text-xs text-navy-400 dark:text-navy-400">
            Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sorted.length)} of {sorted.length}
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-navy-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-slate-300 dark:hover:bg-navy-800"
            >
              Prev
            </button>
            <span className="px-2 py-1 text-xs text-navy-500 dark:text-navy-300">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-navy-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-slate-300 dark:hover:bg-navy-800"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
