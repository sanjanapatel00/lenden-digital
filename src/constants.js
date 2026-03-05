export const formatCurrency = (amount, options) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options
  }).format(amount);
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

// -------------------- Loan Calculation --------------------
// -------------------- Loan Calculation --------------------
// export const calculateLoanTermSummary = (
//   amount,
//   interestRate,
//   interestType,
//   interestPeriod,
//   startDate,
//   dueDate
// ) => {
//   let periods = 0;

//   switch (interestPeriod) {
//     case 'Weekly':
//       periods = 1;
//       break;
//     case '15 Days':
//       periods = 1;
//       break;
//     case 'Monthly':
//       periods = 1;
//       break;
//     case 'Quarterly':
//       periods = 1;
//       break;
//     case 'Yearly':
//       periods = 1;
//       break;
//   }

//   let totalInterest = 0;
//   let totalPayable = 0;

//   if (interestType === 'Simple') {
//     totalInterest = (amount * interestRate * periods) / 100;
//   } else {
//     totalInterest = amount * (Math.pow(1 + interestRate / 100, periods) - 1);
//   }

//   totalPayable = amount + totalInterest;

//   return { totalInterest, totalPayable, periods };
// };



export const calculateLoanTermSummary = (
  amount,
  interestRate,
  interestType,
  interestPeriod,
  startDate,
  dueDate
) => {
  // -------------------------------
  // 1️⃣ Determine number of months/periods
  // -------------------------------
  let periodMultiplier = 1; // default monthly

  switch (interestPeriod) {
    case 'Weekly':
      periodMultiplier = 1; // roughly 1 week = 1/4 month
      break;
    case '15 Days':
      periodMultiplier = 1; // roughly 15 days = 1/2 month
      break;

    case 'Monthly':
      periodMultiplier = 1;
      break;
    case 'Quarterly':
      periodMultiplier = 3; // 3 months
      break;
    case 'Yearly':
      periodMultiplier = 12; // 12 months
      break;
  }

  // -------------------------------
  // 2️⃣ Calculate Interest
  // -------------------------------
  let totalInterest = 0;
  let totalPayable = 0;

  if (interestType === 'Simple') {
    // Simple Interest = (P × R × T) / 100
    totalInterest = (amount * interestRate * periodMultiplier) / 100;
  } else {
    // Compound Interest = P × [(1 + R/100)^T – 1]
    totalInterest =
      amount * (Math.pow(1 + interestRate / 100, periodMultiplier) - 1);
  }

  totalPayable = amount + totalInterest;

  // -------------------------------
  // 3️⃣ Return results
  // -------------------------------
  return {
    totalInterest,
    totalPayable,
    periods: periodMultiplier,
  };
};


// export const calculateInterest = (transaction, untilDate = new Date()) => {
//   // if (!transaction.interestRate || !transaction.interestPeriod || transaction.status === 'Paid') {
//   //   return 0;
//   // }

//   // const principal = transaction.amount;
//   // const ratePerPeriod = transaction.interestRate / 100;
//   // const startDate = new Date(transaction.startDate);
//   // const dueDate = new Date(transaction.dueDate)

//   if (untilDate <= startDate) return 0;

//   const timeDiff = untilDate.getTime() - startDate.getTime();
//   const daysDiff = timeDiff / (1000 * 3600 * 24);

//   let periodsElapsed = 0;

//   switch (transaction.interestPeriod) {
//     case 'Weekly': periodsElapsed = daysDiff / 7; break;
//     case 'Fortnightly': periodsElapsed = daysDiff / 15; break;
//     case 'Monthly': periodsElapsed = daysDiff / 30.4375; break;
//     case 'Quarterly': periodsElapsed = daysDiff / 91.3125; break;
//     case 'Yearly': periodsElapsed = daysDiff / 365.25; break;
//     default: periodsElapsed = 0;
//   }

//   const fullPeriods = Math.floor(periodsElapsed);
//   if (fullPeriods <= 0) return 0;

//   if (transaction.interestType === 'Compound') {
//     const totalPayable = principal * Math.pow((1 + ratePerPeriod), fullPeriods);
//     return totalPayable - principal;
//   }

//   return principal * ratePerPeriod * fullPeriods;
// };




export const calculateInterest = (transaction, untilDate = new Date()) => {
  if (!transaction) return 0;

  // Normalize fields
  const principal = Number(transaction.amount) || 0;
  const interestRate =
    Number(transaction.interestRate ?? transaction.interest_rate) || 0;
  const interestType =
    transaction.interestType ?? transaction.interest_type ?? "Simple";
  const interestPeriod =
    transaction.interestPeriod ?? transaction.interest_period ?? "Monthly";

  const startDateRaw = transaction.startDate ?? transaction.start_date;
  if (!startDateRaw) return 0;

  const startDate = new Date(startDateRaw);
  if (untilDate <= startDate) return 0;

  const ratePerPeriod = interestRate / 100;

  // TIME DIFFERENCE (in days)
  const timeDiff = untilDate.getTime() - startDate.getTime();
  const daysDiff = timeDiff / (1000 * 3600 * 24);

  // INTEREST PERIOD CALC
  let periodsElapsed = 0;

  switch (interestPeriod) {
    case "Weekly":
      periodsElapsed = daysDiff / 7;
      break;
    case "15 Days":
      periodsElapsed = daysDiff / 30;
      break;
    case "Monthly":
      periodsElapsed = daysDiff / 30.4375;
      break;
    case "Quarterly":
      periodsElapsed = daysDiff / 91.3125;
      break;
    case "Yearly":
      periodsElapsed = daysDiff / 365.25;
      break;
    default:
      periodsElapsed = 0;
  }

  const fullPeriods = Math.floor(periodsElapsed);
  if (fullPeriods <= 0) return 0;

  // COMPOUND INTEREST
  if (interestType === "Compound") {
    const totalPayable = principal * Math.pow(1 + ratePerPeriod, fullPeriods);
    return totalPayable - principal;
  }

  // SIMPLE INTEREST
  return principal * ratePerPeriod * fullPeriods;
};
