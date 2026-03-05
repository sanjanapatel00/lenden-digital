// import React, { useState, useMemo } from 'react';
// import { useTransactions } from '../hooks/useTransactions';
// import TransactionCard from './TransactionCard';
// import { Search, X, Filter, BookOpen } from 'lucide-react';
// import { calculateLoanTermSummary } from '../constants';

// // SearchBar Component
// const SearchBar = ({ searchTerm, setSearchTerm, transactions }) => {
//   const filteredSuggestions = useMemo(() => {
//     if (!searchTerm) return [];
//     return transactions
//       .map((t) => t.borrowerName)
//       .filter(
//         (name, index, array) =>
//           name.toLowerCase().startsWith(searchTerm.toLowerCase()) &&
//           array.indexOf(name) === index
//       );
//   }, [searchTerm, transactions]);

//   return (
//     <div className="relative mb-4">
//       <Search
//         className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500"
//         size={20}
//       />

//       <input
//         type="text"
//         placeholder="Search by borrower name..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         className="w-full pl-12 pr-4 py-3 border-2 border-emerald-200 rounded-xl bg-white"
//       />

//       {searchTerm && (
//         <button
//           onClick={() => setSearchTerm('')}
//           className="absolute right-4 top-1/2 -translate-y-1/2 p-1"
//         >
//           <X size={18} className="text-gray-400" />
//         </button>
//       )}

//       {filteredSuggestions.length > 0 && (
//         <ul className="absolute z-10 w-full mt-1 bg-white border border-emerald-200 rounded-xl shadow-lg max-h-40 overflow-y-auto">
//           {filteredSuggestions.map((name, idx) => (
//             <li
//               key={idx}
//               className="px-4 py-2 cursor-pointer hover:bg-emerald-50"
//               onClick={() => setSearchTerm(name)}
//             >
//               {name}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// const TransactionList = () => {
//   const { transactions, loading } = useTransactions();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filter, setFilter] = useState('All');

//   // Filtered transactions
//   const filteredTransactions = useMemo(() => {
//     return transactions
//       .filter((t) => (filter === 'All' ? true : t.status === filter))
//       .filter((t) =>
//         t.borrowerName.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//   }, [transactions, searchTerm, filter]);

//   // Stats
//   const stats = useMemo(() => {
//     return {
//       total: transactions.length,
//       pending: transactions.filter((t) => t.status === 'Pending').length,
//       paid: transactions.filter((t) => t.status === 'Paid').length,
//       overdue: transactions.filter((t) => t.status === 'Overdue').length,
//     };
//   }, [transactions]);

//   const filterOptions = [
//     { label: 'All', icon: '📋' },
//     { label: 'Pending', icon: '⏳' },
//     { label: 'Paid', icon: '✓' },
//     { label: 'Overdue', icon: '⚠️' },
//   ];

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center pb-32">
//         <p>Loading transactions...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 p-4 md:p-6 pb-4">
//       <div className="max-w-4xl mx-auto">

//         {/* Search */}
//         <SearchBar
//           transactions={transactions}
//           searchTerm={searchTerm}
//           setSearchTerm={setSearchTerm}
//         />

//         {/* Filters */}
//         <div className="bg-white rounded-xl p-4 border shadow-sm mb-6">
//           <div className="flex items-center gap-2 mb-3">
//             <Filter size={16} className="text-emerald-600" />
//             <p className="text-sm font-semibold text-gray-700">
//               Filter by Status
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {filterOptions.map((option) => (
//               <button
//                 key={option.label}
//                 onClick={() => setFilter(option.label)}
//                 className={`px-4 py-2 text-sm font-semibold rounded-lg flex items-center gap-2 ${filter === option.label
//                     ? 'bg-emerald-500 text-white'
//                     : 'bg-gray-100 text-gray-700'
//                   }`}
//               >
//                 <span>{option.icon}</span>
//                 {option.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Transactions */}
//         <div className="space-y-4">
//           {filteredTransactions.length > 0 ? (
//             filteredTransactions.map((transaction) => {
//               const summary = calculateLoanTermSummary(
//                 transaction.amount,
//                 transaction.interestRate,
//                 transaction.interestType,
//                 transaction.interestPeriod,
//                 transaction.startDate,
//                 transaction.dueDate || transaction.due_date
//               );

//               return (
//                 <TransactionCard
//                   key={transaction.id}
//                   transaction={{
//                     ...transaction,
//                     interestAccrued: summary.totalInterest,
//                     totalPayable: summary.totalPayable,
//                   }}
//                 />
//               );
//             })
//           ) : (
//             <div className="p-12 bg-white rounded-xl border text-center">
//               <BookOpen size={40} className="mx-auto mb-3 text-emerald-600" />
//               <p className="font-semibold">No transactions found</p>
//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default TransactionList;




import React, { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import TransactionCard from './TransactionCard';
import { Search, X, Filter, BookOpen } from 'lucide-react';
import { calculateLoanTermSummary } from '../constants';
import { useTranslation } from "react-i18next"; // ✅ Added

// SearchBar Component
const SearchBar = ({ searchTerm, setSearchTerm, transactions }) => {
  const { t } = useTranslation(); // ✅ Added

  const filteredSuggestions = useMemo(() => {
    if (!searchTerm) return [];
    return transactions
      .map((t) => t.borrowerName)
      .filter(
        (name, index, array) =>
          name.toLowerCase().startsWith(searchTerm.toLowerCase()) &&
          array.indexOf(name) === index
      );
  }, [searchTerm, transactions]);

  return (
    <div className="relative mb-4">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500"
        size={20}
      />

      <input
        type="text"
        placeholder={t("transactions.searchPlaceholder")}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-12 pr-4 py-3 border-2 border-emerald-200 rounded-xl bg-white"
      />

      {searchTerm && (
        <button
          onClick={() => setSearchTerm('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1"
        >
          <X size={18} className="text-gray-400" />
        </button>
      )}

      {filteredSuggestions.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-emerald-200 rounded-xl shadow-lg max-h-40 overflow-y-auto">
          {filteredSuggestions.map((name, idx) => (
            <li
              key={idx}
              className="px-4 py-2 cursor-pointer hover:bg-emerald-50"
              onClick={() => setSearchTerm(name)}
            >
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const TransactionList = () => {
  const { t } = useTranslation(); // ✅ Added
  const { transactions, loading } = useTransactions();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => (filter === 'All' ? true : t.status === filter))
      .filter((t) =>
        t.borrowerName.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [transactions, searchTerm, filter]);

  // Stats
  const stats = useMemo(() => {
    return {
      total: transactions.length,
      pending: transactions.filter((t) => t.status === 'Pending').length,
      paid: transactions.filter((t) => t.status === 'Paid').length,
      overdue: transactions.filter((t) => t.status === 'Overdue').length,
    };
  }, [transactions]);

  const filterOptions = [
    { label: 'All', icon: '📋', key: "transactions.filterAll" },
    { label: 'Pending', icon: '⏳', key: "transactions.filterPending" },
    { label: 'Paid', icon: '✓', key: "transactions.filterPaid" },
    { label: 'Overdue', icon: '⚠️', key: "transactions.filterOverdue" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pb-32">
        <p>{t("transactions.loading")}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 p-1 md:p-6 pb-4">
      <div className="max-w-4xl mx-auto">

        {/* Search */}
        <SearchBar
          transactions={transactions}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border shadow-sm mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={16} className="text-emerald-600" />
            <p className="text-sm font-semibold text-gray-700">
              {t("transactions.filterByStatus")}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => setFilter(option.label)}
                className={`px-4 py-2 text-sm font-semibold rounded-lg flex items-center gap-2 ${filter === option.label
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-700'
                  }`}
              >
                <span>{option.icon}</span>
                {t(option.key)}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="space-y-4">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => {
              const summary = calculateLoanTermSummary(
                transaction.amount,
                transaction.interestRate,
                transaction.interestType,
                transaction.interestPeriod,
                transaction.startDate,
                transaction.dueDate || transaction.due_date
              );

              return (
                <TransactionCard
                  key={transaction.id}
                  transaction={{
                    ...transaction,
                    interestAccrued: summary.totalInterest,
                    totalPayable: summary.totalPayable,
                  }}
                />
              );
            })
          ) : (
            <div className="p-12 bg-white rounded-xl border text-center">
              <BookOpen size={40} className="mx-auto mb-3 text-emerald-600" />
              <p className="font-semibold">{t("transactions.noTransactions")}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default TransactionList;

