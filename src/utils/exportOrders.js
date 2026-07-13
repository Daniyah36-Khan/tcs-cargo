import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { formatDate } from './dateFormatters'

const EXPORT_COLUMNS = ['Tracking ID', 'Sender', 'Receiver', 'Type', 'Weight (kg)', 'Status', 'Booked']

/**
 * @param {object[]} orders
 * @returns {string[][]}
 */
function toRows(orders) {
  return orders.map((o) => [
    o.trackingId, o.senderName, o.receiverName, o.parcelType,
    String(o.weight), o.status, formatDate(o.createdAt),
  ])
}

/**
 * Downloads the given orders as a CSV file.
 * @param {object[]} orders
 * @param {string} [filename='orders.csv']
 */
export function exportOrdersToCSV(orders, filename = 'orders.csv') {
  const rows = [EXPORT_COLUMNS, ...toRows(orders)]
  const csv = rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

/**
 * Downloads the given orders as a PDF report.
 * @param {object[]} orders
 * @param {string} [filename='orders.pdf']
 */
export function exportOrdersToPDF(orders, filename = 'orders.pdf') {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text('TCS Cargo — Orders Report', 14, 18)
  doc.setFontSize(10)
  doc.setTextColor(100)
  doc.text(`Generated on ${new Date().toLocaleString('en-GB')}`, 14, 24)

  autoTable(doc, {
    startY: 30,
    head: [EXPORT_COLUMNS],
    body: toRows(orders),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [14, 42, 71] },
  })

  doc.save(filename)
}
