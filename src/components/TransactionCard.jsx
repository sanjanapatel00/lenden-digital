// import React from 'react';
// import { Link } from 'react-router-dom';
// import { ChevronRight, TrendingUp, Calendar, DollarSign } from 'lucide-react';
// import { formatCurrency, formatDate, calculateInterest } from '../constants';

// const TransactionCard = ({ transaction, compact = false, showBadge = false }) => {
//   const { id, borrowerName, amount, status, dueDate, borrowerPhotoUrl } = transaction;

//   const statusStyles = {
//     Paid: {
//       bg: 'bg-emerald-50',
//       text: 'text-emerald-700',
//       badge: 'bg-emerald-500',
//       border: 'border-emerald-200',
//       icon: '✓'
//     },
//     Pending: {
//       bg: 'bg-amber-50',
//       text: 'text-amber-700',
//       badge: 'bg-amber-500',
//       border: 'border-amber-200',
//       icon: '⏱'
//     },
//     Overdue: {
//       bg: 'bg-red-50',
//       text: 'text-red-700',
//       badge: 'bg-red-500',
//       border: 'border-red-200',
//       icon: '!'
//     },
//   };

//   const currentStatusStyle = statusStyles[status] || {
//     bg: 'bg-gray-50',
//     text: 'text-gray-700',
//     badge: 'bg-gray-500',
//     border: 'border-gray-200',
//     icon: '•'
//   };

//   const totalPaid = transaction.payments.reduce((sum, p) => sum + p.amount, 0);
//   const interestAccrued =
//     transaction.interestAccrued ??
//     transaction.totalInterest ??
//     0;


//   const outstandingBalance =
//     (transaction.totalPayable ?? transaction.amount + interestAccrued) - totalPaid;

//   const paidPercentage = (totalPaid / (transaction.totalPayable ?? (transaction.amount + interestAccrued))) * 100;


//   const borrowerInitial = borrowerName ? borrowerName.charAt(0).toUpperCase() : '?';

//   if (compact) {
//     return (
//       <Link to={`/transaction/${id}`} className="block">
//         <div className="bg-white p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 hover:scale-102">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3 flex-1">
//               {borrowerPhotoUrl ? (
//                 <img
//                   src={borrowerPhotoUrl}
//                   alt={borrowerName}
//                   className="w-12 h-12 rounded-full object-cover shadow-md"
//                 />
//               ) : (
//                 <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
//                   {borrowerInitial}
//                 </div>
//               )}
//               <div className="flex-1 min-w-0">
//                 <p className="font-semibold text-gray-800 truncate">{borrowerName}</p>
//                 <p className="text-xs text-gray-500">
//                   Due: {transaction.dueDate ? formatDate(transaction.dueDate) : "—"}
//                 </p>

//                 {/* =========================| */}
//               </div>
//             </div>
//             <div className="text-right ml-2">
//               <p className="font-bold text-emerald-600 text-sm">
//                 {formatCurrency(outstandingBalance > 0 ? outstandingBalance : 0, { maximumFractionDigits: 0 })}
//               </p>
//               <ChevronRight size={18} className="text-emerald-400 ml-auto" />
//             </div>
//           </div>
//         </div>
//       </Link>
//     );
//   }

//   return (
//     <Link to={`/transaction/${id}`} className="block group">
//       <div className={`bg-white rounded-2xl border-2 ${currentStatusStyle.border} shadow-md hover:shadow-xl transition-all duration-300 hover:scale-102 overflow-hidden`}>

//         {/* Top Section - Status Bar */}
//         <div className={`${currentStatusStyle.bg} px-4 py-2  border-b ${currentStatusStyle.border} flex items-center justify-between`}>
//           <div className="flex items-center space-x-2">
//             <div className={`w-2 h-2 rounded-full ${currentStatusStyle.badge}`}></div>
//             <span className={`text-xs font-bold ${currentStatusStyle.text} uppercase tracking-wider`}>
//               {status}
//             </span>
//           </div>
//           {/* <div className="flex items-center space-x-1">
//             <TrendingUp size={14} className={currentStatusStyle.text} />
//             <span className={`text-xs font-semibold ${currentStatusStyle.text}`}>
//               {paidPercentage}% Paid
//             </span>
//           </div> */}
//         </div>

//         {/* Main Content */}
//         <div className="p-2">
//           <div className="flex items-start justify-between gap-4 mb-4">
//             {/* Borrower Info */}
//             <div className="flex items-start space-x-4 flex-1">
//               {borrowerPhotoUrl ? (
//                 <img
//                   src={borrowerPhotoUrl}
//                   alt={borrowerName}
//                   className="w-10 h-10 rounded-xl object-cover shadow-md flex-shrink-0"
//                 />
//               ) : (
//                 <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-2xl shadow-md flex-shrink-0">
//                   {borrowerInitial}
//                 </div>
//               )}
//               <div className="flex-1 min-w-0">
//                 <h4 className="font-semibold text-gray-800 text-lg -mt-2 truncate">{borrowerName}</h4>
//                 <div className="flex items-center space-x-4 text-sm mt-2">
//                   <div className="flex font-bold items-center  text-gray-600 ">

//                     <span>{formatCurrency(amount, { maximumFractionDigits: 0 })}</span>
//                   </div>
//                   <div className="flex items-center text-gray-600  -mt-1">
//                     <Calendar size={18} />
//                     <span>{formatDate(transaction.dueDate)}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Status Badge */}
//             {/* <div className={`px-3 py-1 rounded-lg font-bold ${currentStatusStyle.bg} ${currentStatusStyle.text} font-bold text-xs whitespace-nowrap`}>
//               {status}
//             </div> */}
//           </div>

//           {/* Progress Bar */}
//           {/* <div className="mb-4">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-xs font-semibold text-gray-600">Payment Progress</span>
//               <span className="text-xs font-bold text-emerald-600">{paidPercentage}%</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div 
//                 className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-500"
//                 style={{ width: `${paidPercentage}%` }}
//               ></div>
//             </div>
//           </div> */}

//           {/* Outstanding Balance */}
//           <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-1 border border-emerald-200 flex items-center justify-between -mb-2 -mt-2">
//             <div>
//               <p className="text-xs text-gray-600 font-medium">Outstanding Balance</p>
//               <p className="text-xl font-bold text-emerald-700">
//                 {formatCurrency(outstandingBalance > 0 ? outstandingBalance : 0, { maximumFractionDigits: 0 })}
//               </p>
//             </div>
//             <ChevronRight className="text-emerald-500 group-hover:translate-x-1 transition-transform" size={24} />
//           </div>

//           {/* Details Footer */}
//           <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
//             <div>
//               <span className="font-medium text-gray-700">Total Paid:</span>
//               <span className="ml-1 text-emerald-600 font-bold">{formatCurrency(totalPaid, { maximumFractionDigits: 0 })}</span>
//             </div>
//             <div>
//               <span className="font-medium text-gray-700">Interest:</span>
//               <span className="ml-1 text-amber-600 font-bold">
//                 {formatCurrency(interestAccrued, { maximumFractionDigits: 0 })}
//               </span>
//             </div>

//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default TransactionCard;






import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar } from 'lucide-react';
import { useTranslation } from "react-i18next";
import { formatCurrency, formatDate } from '../constants';

const TransactionCard = ({ transaction, compact = false, showBadge = false }) => {
  const { t } = useTranslation();

  const { id, borrowerName, amount, status, dueDate, borrowerPhotoUrl } = transaction;

  const statusStyles = {
    Paid: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      badge: 'bg-emerald-500',
      border: 'border-emerald-200',
      icon: '✓'
    },
    Pending: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      badge: 'bg-amber-500',
      border: 'border-amber-200',
      icon: '⏱'
    },
    Overdue: {
      bg: 'bg-red-50',
      text: 'text-red-700',
      badge: 'bg-red-500',
      border: 'border-red-200',
      icon: '!'
    }
  };

  const currentStatusStyle = statusStyles[status] || {
    bg: 'bg-gray-50',
    text: 'text-gray-700',
    badge: 'bg-gray-500',
    border: 'border-gray-200',
    icon: '•'
  };

  const totalPaid = transaction.payments.reduce((sum, p) => sum + p.amount, 0);
  const interestAccrued = transaction.interestAccrued ?? transaction.totalInterest ?? 0;

  const outstandingBalance =
    (transaction.totalPayable ?? transaction.amount + interestAccrued) - totalPaid;

  const borrowerInitial = borrowerName ? borrowerName.charAt(0).toUpperCase() : "?";

  /* ====================== COMPACT CARD VIEW ======================= */
  if (compact) {
    return (
      <Link to={`/transaction/${id}`} className="block">
        <div className="bg-white p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 hover:scale-102">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 flex-1">

              {borrowerPhotoUrl ? (
                <img
                  src={borrowerPhotoUrl}
                  alt={borrowerName}
                  className="w-12 h-12 rounded-full object-cover shadow-md"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {borrowerInitial}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">{borrowerName}</p>

                <p className="text-xs text-gray-500">
                  {t("transactionCard.due")}: {dueDate ? formatDate(dueDate) : "—"}
                </p>
              </div>
            </div>

            <div className="text-right ml-2">
              <p className="font-bold text-emerald-600 text-sm">
                {formatCurrency(outstandingBalance > 0 ? outstandingBalance : 0)}
              </p>
              <ChevronRight size={18} className="text-emerald-400 ml-auto" />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  /* ====================== FULL CARD VIEW ======================= */
  return (
    <Link to={`/transaction/${id}`} className="block group">
      <div className={`bg-white rounded-2xl border-2 ${currentStatusStyle.border} shadow-md hover:shadow-xl transition-all duration-300 hover:scale-102 overflow-hidden`}>

        {/* STATUS BAR */}
        <div className={`${currentStatusStyle.bg} px-4 py-2 border-b ${currentStatusStyle.border} flex items-center justify-between`}>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${currentStatusStyle.badge}`}></div>

            <span className={`text-xs font-bold ${currentStatusStyle.text}`}>
              {t(`transactionCard.status.${status}`)}
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-2">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-start space-x-4 flex-1">
              {borrowerPhotoUrl ? (
                <img
                  src={borrowerPhotoUrl}
                  alt={borrowerName}
                  className="w-10 h-10 rounded-xl object-cover shadow-md"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-2xl shadow-md">
                  {borrowerInitial}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-800 text-lg -mt-2 truncate">{borrowerName}</h4>

                <div className="flex items-center space-x-4 text-sm mt-2">
                  <div className="font-bold text-gray-600">
                    {formatCurrency(amount)}
                  </div>

                  <div className="flex items-center text-gray-600 -mt-1">
                    <Calendar size={18} />
                    <span>{formatDate(transaction.dueDate)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Outstanding */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-2 border border-emerald-200 flex items-center justify-between -mb-2 -mt-2">
            <div>
              <p className="text-xs text-gray-600 font-medium">
                {t("transactionCard.outstanding")}
              </p>

              <p className="text-xl font-bold text-emerald-700">
                {formatCurrency(outstandingBalance)}
              </p>
            </div>

            <ChevronRight className="text-emerald-500 group-hover:translate-x-1 transition-transform" size={24} />
          </div>

          {/* FOOTER */}
          <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
            <div>
              <span className="font-medium ml-2 text-gray-700">{t("transactionCard.totalPaid")}:</span>
              <span className="ml-1 text-emerald-600 font-bold">
                {formatCurrency(totalPaid)}
              </span>
            </div>

            <div>
              <span className="font-medium text-gray-700">{t("transactionCard.interest")}:</span>
              <span className="ml-1 text-amber-600 font-bold">
                {formatCurrency(interestAccrued)}
              </span>
            </div>
          </div>

        </div>
      </div>
    </Link>
  );
};

export default TransactionCard;

