/**
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())
}

/**
 * @param {string} phone
 * @returns {boolean}
 */
export function isValidPhone(phone) {
  return /^[+]?[\d\s-]{7,15}$/.test(String(phone).trim())
}

/**
 * @param {string} value
 * @returns {boolean}
 */
export function isRequired(value) {
  return value !== undefined && value !== null && String(value).trim().length > 0
}

/**
 * @param {number|string} value
 * @returns {boolean}
 */
export function isPositiveNumber(value) {
  const n = Number(value)
  return !Number.isNaN(n) && n > 0
}

/**
 * Validates the order form and returns a map of field -> error message.
 * @param {object} order
 * @returns {Record<string,string>}
 */
export function validateOrderForm(order) {
  const errors = {}
  if (!isRequired(order.senderName)) errors.senderName = 'Sender name is required'
  if (!isRequired(order.senderPhone)) errors.senderPhone = 'Sender phone is required'
  else if (!isValidPhone(order.senderPhone)) errors.senderPhone = 'Enter a valid phone number'
  if (!isRequired(order.senderAddress)) errors.senderAddress = 'Sender address is required'

  if (!isRequired(order.receiverName)) errors.receiverName = 'Receiver name is required'
  if (!isRequired(order.receiverPhone)) errors.receiverPhone = 'Receiver phone is required'
  else if (!isValidPhone(order.receiverPhone)) errors.receiverPhone = 'Enter a valid phone number'
  if (!isRequired(order.receiverAddress)) errors.receiverAddress = 'Receiver address is required'

  if (!isPositiveNumber(order.weight)) errors.weight = 'Enter a valid weight in kg'
  if (!isRequired(order.parcelType)) errors.parcelType = 'Select a parcel type'

  return errors
}

/**
 * Validates the customer form and returns a map of field -> error message.
 * @param {object} customer
 * @returns {Record<string,string>}
 */
export function validateCustomerForm(customer) {
  const errors = {}
  if (!isRequired(customer.name)) errors.name = 'Name is required'
  if (!isRequired(customer.email)) errors.email = 'Email is required'
  else if (!isValidEmail(customer.email)) errors.email = 'Enter a valid email'
  if (!isRequired(customer.phone)) errors.phone = 'Phone is required'
  else if (!isValidPhone(customer.phone)) errors.phone = 'Enter a valid phone number'
  if (!isRequired(customer.address)) errors.address = 'Address is required'
  return errors
}
