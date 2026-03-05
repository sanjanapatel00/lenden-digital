// Enums converted to plain JS objects
export const TransactionStatus = {
  Pending: 'Pending',
  Paid: 'Paid',
  Overdue: 'Overdue',
};

export const PaymentType = {
  OneTime: 'One-time',
  Weekly: 'Weekly',
  Monthly: 'Monthly',
};

export const InterestType = {
  Simple: 'Simple',
  Compound: 'Compound',
};

export const InterestPeriod = {

  Weekly: 'Weekly',
  Fortnightly: '15 Days',
  Monthly: 'Monthly',
  Quarterly: 'Quarterly',
  Yearly: 'Yearly',
};

// Example structures (no TypeScript interfaces in JS, just documentation)

/**
 * @typedef {Object} Payment
 * @property {string} id
 * @property {string} date
 * @property {number} amount
 */

/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {string} borrowerName
 * @property {string} borrowerPhone
 * @property {number} amount
 * @property {number} [interestRate]
 * @property {string} [interestPeriod]
 * @property {string} [interestType]
 * @property {string} startDate
 * @property {string} dueDate
 * @property {string} paymentType
 * @property {string} status
 * @property {Payment[]} payments
 * @property {string} [notes]
 * @property {string} [borrowerPhotoUrl]
 */

/**
 * @typedef {Object} Profile
 * @property {string} id
 * @property {string} [full_name]
 * @property {string} [phone_number]
 * @property {number} [default_interest_rate]
 * @property {number} [reminder_interval]
 * @property {boolean} [enable_default_reminders]
 */

// Example usage:
const exampleTransaction = {
  id: 'txn_1',
  borrowerName: 'John Doe',
  borrowerPhone: '9876543210',
  amount: 10000,
  interestRate: 10,
  interestPeriod: InterestPeriod.Monthly,
  interestType: InterestType.Simple,
  startDate: '2025-01-01',
  dueDate: '2025-02-01',
  paymentType: PaymentType.Monthly,
  status: TransactionStatus.Pending,
  payments: [],
};
