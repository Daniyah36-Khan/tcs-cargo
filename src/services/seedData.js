export const STATUS_STEPS = ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered']

const now = Date.now()
const day = 86400000

function historyUpTo(stepIndex, bookedAt) {
  return STATUS_STEPS.slice(0, stepIndex + 1).map((status, i) => ({
    status,
    timestamp: new Date(bookedAt + i * 5 * 3600000).toISOString(),
  }))
}

export const seedCustomers = [
  { id: 'c1', name: 'Ayesha Raza', email: 'ayesha.raza@example.com', phone: '0301-2345678', address: 'DHA Phase 5, Lahore', createdAt: new Date(now - 40 * day).toISOString() },
  { id: 'c2', name: 'Bilal Ahmed', email: 'bilal.ahmed@example.com', phone: '0333-1122334', address: 'Gulberg III, Lahore', createdAt: new Date(now - 35 * day).toISOString() },
  { id: 'c3', name: 'Sana Malik', email: 'sana.malik@example.com', phone: '0321-9988776', address: 'Clifton Block 4, Karachi', createdAt: new Date(now - 30 * day).toISOString() },
  { id: 'c4', name: 'Usman Tariq', email: 'usman.tariq@example.com', phone: '0345-6677889', address: 'F-10 Markaz, Islamabad', createdAt: new Date(now - 20 * day).toISOString() },
  { id: 'c5', name: 'Hira Sheikh', email: 'hira.sheikh@example.com', phone: '0300-1234567', address: 'Model Town, Lahore', createdAt: new Date(now - 12 * day).toISOString() },
]

export const seedOrders = [
  {
    id: 'o1', trackingId: 'TCS-20260706-0001',
    senderName: 'Ayesha Raza', senderPhone: '0301-2345678', senderAddress: 'DHA Phase 5, Lahore',
    receiverName: 'Kamran Iqbal', receiverPhone: '0312-5566778', receiverAddress: 'Johar Town, Lahore',
    weight: 2.5, dimensions: '30x20x15', parcelType: 'Documents',
    status: 'Delivered', createdAt: new Date(now - 7 * day).toISOString(),
    history: historyUpTo(4, now - 7 * day),
  },
  {
    id: 'o2', trackingId: 'TCS-20260709-0001',
    senderName: 'Bilal Ahmed', senderPhone: '0333-1122334', senderAddress: 'Gulberg III, Lahore',
    receiverName: 'Fatima Noor', receiverPhone: '0300-9988112', receiverAddress: 'Saddar, Rawalpindi',
    weight: 5, dimensions: '40x30x25', parcelType: 'Electronics',
    status: 'In Transit', createdAt: new Date(now - 4 * day).toISOString(),
    history: historyUpTo(2, now - 4 * day),
  },
  {
    id: 'o3', trackingId: 'TCS-20260710-0001',
    senderName: 'Sana Malik', senderPhone: '0321-9988776', senderAddress: 'Clifton Block 4, Karachi',
    receiverName: 'Ali Raza', receiverPhone: '0345-1122009', receiverAddress: 'North Nazimabad, Karachi',
    weight: 1.2, dimensions: '20x15x10', parcelType: 'Documents',
    status: 'Out for Delivery', createdAt: new Date(now - 3 * day).toISOString(),
    history: historyUpTo(3, now - 3 * day),
  },
  {
    id: 'o4', trackingId: 'TCS-20260711-0001',
    senderName: 'Usman Tariq', senderPhone: '0345-6677889', senderAddress: 'F-10 Markaz, Islamabad',
    receiverName: 'Zainab Fahad', receiverPhone: '0333-4455667', receiverAddress: 'Bahria Town, Rawalpindi',
    weight: 8, dimensions: '50x40x30', parcelType: 'Fragile',
    status: 'Picked Up', createdAt: new Date(now - 2 * day).toISOString(),
    history: historyUpTo(1, now - 2 * day),
  },
  {
    id: 'o5', trackingId: 'TCS-20260712-0001',
    senderName: 'Hira Sheikh', senderPhone: '0300-1234567', senderAddress: 'Model Town, Lahore',
    receiverName: 'Omar Farooq', receiverPhone: '0301-7788990', receiverAddress: 'Township, Lahore',
    weight: 3.4, dimensions: '35x25x20', parcelType: 'Clothing',
    status: 'Booked', createdAt: new Date(now - 1 * day).toISOString(),
    history: historyUpTo(0, now - 1 * day),
  },
  {
    id: 'o6', trackingId: 'TCS-20260705-0001',
    senderName: 'Ayesha Raza', senderPhone: '0301-2345678', senderAddress: 'DHA Phase 5, Lahore',
    receiverName: 'Nadia Aslam', receiverPhone: '0312-3344556', receiverAddress: 'Iqbal Town, Lahore',
    weight: 0.8, dimensions: '15x10x5', parcelType: 'Documents',
    status: 'Delivered', createdAt: new Date(now - 8 * day).toISOString(),
    history: historyUpTo(4, now - 8 * day),
  },
  {
    id: 'o7', trackingId: 'TCS-20260708-0001',
    senderName: 'Bilal Ahmed', senderPhone: '0333-1122334', senderAddress: 'Gulberg III, Lahore',
    receiverName: 'Hamza Khalid', receiverPhone: '0300-1122334', receiverAddress: 'Cantt, Multan',
    weight: 12, dimensions: '60x45x35', parcelType: 'Machinery Parts',
    status: 'In Transit', createdAt: new Date(now - 5 * day).toISOString(),
    history: historyUpTo(2, now - 5 * day),
  },
]
