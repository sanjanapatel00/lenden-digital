// import React, { useState, useMemo } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import { useTransactions } from '../hooks/useTransactions';
// import {
//   ArrowLeft,
//   User,
//   Phone,
//   IndianRupee,
//   Percent,
//   Calendar,
//   FileText,
//   Send,
//   CheckCircle,
//   PlusCircle,
//   Landmark,
//   Clock,
//   Loader,
//   Edit,
//   Info,
//   X,
//   AlertCircle,
// } from 'lucide-react';
// import { formatCurrency, formatDate, calculateInterest, calculateLoanTermSummary } from '../constants';
// import { useProfile } from '../hooks/useProfile';


// const DetailItem = ({ icon, label, value }) => (
//   <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
//     <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-3 flex-shrink-0">
//       {icon}
//     </div>
//     <div className="flex-1 min-w-0">
//       <p className="text-xs font-medium text-gray-600">{label}</p>
//       <p className="text-sm font-bold text-gray-900 break-words mt-1">{value || '-'}</p>
//     </div>
//   </div>
// );

// const AddPaymentModal = ({ onClose, onAddPayment, maxAmount }) => {
//   const [amount, setAmount] = useState('');
//   const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     const parsedAmount = parseFloat(amount);

//     if (!amount || parsedAmount <= 0) {
//       setError('Please enter a valid amount');
//       return;
//     }

//     if (parsedAmount > maxAmount) {
//       setError(`Amount cannot exceed ₹${formatCurrency(maxAmount)}`);
//       return;
//     }

//     setIsSubmitting(true);
//     await onAddPayment(parsedAmount, date);
//     setIsSubmitting(false);
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-emerald-100 animate-slideIn">
//         <div className="flex items-center justify-between mb-6">
//           <h3 className="text-xl font-bold text-gray-800">Add Payment Entry</h3>
//           <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
//             <X size={20} className="text-gray-500" />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label htmlFor="paymentAmount" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//               <IndianRupee size={16} className="mr-2 text-emerald-600" />
//               Amount Received
//             </label>
//             <input
//               type="number"
//               id="paymentAmount"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               placeholder="Enter amount"
//               className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900"
//               required
//             />
//             <p className="text-xs text-gray-500 mt-1">Max: {formatCurrency(maxAmount)}</p>
//           </div>

//           <div>
//             <label htmlFor="paymentDate" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//               <Calendar size={16} className="mr-2 text-emerald-600" />
//               Payment Date
//             </label>
//             <input
//               type="date"
//               id="paymentDate"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900"
//               required
//             />
//           </div>

//           {error && (
//             <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
//               <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
//               <p className="text-sm text-red-700">{error}</p>
//             </div>
//           )}

//           <div className="flex gap-2 pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
//               disabled={isSubmitting}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
//               disabled={isSubmitting}
//             >
//               {isSubmitting && <Loader className="animate-spin" size={18} />}
//               {isSubmitting ? 'Adding...' : 'Add Payment'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// const SummaryCard = ({ label, value, icon, color }) => (
//   <div className={`bg-white rounded-2xl p-4 shadow-md border-l-4 hover:shadow-lg transition-all ${color}`}>
//     <div className="flex items-center justify-between mb-2">
//       <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{label}</p>
//       <div className={`p-2 rounded-lg text-white`} style={{ backgroundColor: color.split('-')[1] }}>
//         {icon}
//       </div>
//     </div>
//     <p className="text-2xl font-bold text-gray-900">{value}</p>
//   </div>
// );

// const TransactionDetail = () => {
//   const { profile } = useProfile();
//   const loggedInUserName = profile?.full_name || "your lender";


//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { getTransactionById, updateTransaction, addPayment, loading } = useTransactions();
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const transaction = id ? getTransactionById(id) : undefined;






//   const { totalPaid, interestAccrued, totalInterest, totalPayable, outstandingBalance } = useMemo(() => {
//     if (!transaction) {
//       return { totalPaid: 0, interestAccrued: 0, totalInterest: 0, totalPayable: 0, outstandingBalance: 0 };
//     }

//     const totalPaid = transaction.payments.reduce((sum, p) => sum + p.amount, 0);

//     // Use ONLY centralized formula
//     const summary = calculateLoanTermSummary(
//       transaction.amount,
//       transaction.interestRate,
//       transaction.interestType,
//       transaction.interestPeriod,
//       transaction.startDate,
//       transaction.dueDate || transaction.due_date
//     );

//     const interestAccrued = summary.totalInterest;   // FIX HERE
//     const totalInterest = summary.totalInterest;
//     const totalPayable = summary.totalPayable;

//     const outstandingBalance = totalPayable - totalPaid;

//     return { totalPaid, interestAccrued, totalInterest, totalPayable, outstandingBalance };
//   }, [transaction]);



//   const historyWithBalance = useMemo(() => {
//     if (!transaction) return [];

//     const historyItems = [
//       { date: transaction.startDate, particulars: 'Loan Disbursed', debit: transaction.amount, credit: null },
//       ...transaction.payments.map((p) => ({
//         date: p.date,
//         particulars: 'Payment Received',
//         debit: null,
//         credit: p.amount,
//       })),
//     ].sort((a, b) => new Date(a.date) - new Date(b.date));

//     const processedHistory = [];
//     let totalPaymentsSoFar = 0;

//     for (const item of historyItems) {
//       if (item.credit) {
//         totalPaymentsSoFar += item.credit;
//       }

//       const itemDate = new Date(item.date);
//       itemDate.setHours(23, 59, 59, 999);

//       const interestAccruedToItemDate = calculateInterest(transaction, itemDate);
//       const balance = transaction.amount + interestAccruedToItemDate - totalPaymentsSoFar;

//       processedHistory.push({ ...item, balance });
//     }

//     return processedHistory;
//   }, [transaction]);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center pb-4">
//         <div className="text-center space-y-4">
//           <div className="relative w-16 h-16 mx-auto">
//             <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg animate-pulse"></div>
//             <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600"></div>
//           </div>
//           <p className="text-gray-700 font-semibold">Loading transaction details...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!transaction) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center pb-32">
//         <div className="text-center space-y-4">
//           <AlertCircle className="w-16 h-16 text-red-500 mx-auto" />
//           <p className="text-gray-700 font-semibold text-lg">Transaction not found</p>
//           <button
//             onClick={() => navigate('/transactions')}
//             className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all"
//           >
//             Back to Transactions
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const borrowerInitial = transaction.borrowerName ? transaction.borrowerName.charAt(0).toUpperCase() : '?';




//   const sendWhatsAppReminder = () => {
//     const cleanPhone = transaction.borrowerPhone?.replace(/\D/g, '');

//     if (!cleanPhone) {
//       alert("Invalid phone number for WhatsApp!");
//       return;
//     }

//     const lenderName = loggedInUserName;  // already safely resolved above

//     const message = `Hi ${transaction.borrowerName}, this is a friendly reminder from ${lenderName}. You have an outstanding balance of ${formatCurrency(outstandingBalance)} for your loan of ${formatCurrency(transaction.amount)} taken on ${formatDate(transaction.startDate)}. Your due date is ${formatDate(transaction.dueDate || transaction.due_date)}. Please make the payment on time. 🙏`;

//     const encodedMessage = encodeURIComponent(message);
//     window.open(`https://wa.me/${cleanPhone}?text=${encodedMessage}`, '_blank');
//   };




//   const handleMarkAsPaid = async () => {
//     const updatedTransaction = { ...transaction, status: 'Paid' };
//     await updateTransaction(updatedTransaction);
//   };

//   const handleAddPayment = async (amount, date) => {
//     await addPayment(transaction.id, { amount, date });
//     setIsModalOpen(false);
//   };

//   const paidPercentage = transaction.amount + interestAccrued > 0
//     ? Math.round((totalPaid / (transaction.amount + interestAccrued)) * 100)
//     : 0;






//   const principalAmount = Number(transaction.amount) || 0;
//   const interestAmount = Number(interestAccrued) || 0;
//   const totalAmount = principalAmount + interestAmount;

//   const interestRate = transaction.interestRate ?? transaction.interest_rate ?? null;
//   const interestPeriod = transaction.interestPeriod ?? transaction.interest_period ?? null;

//   return (
//     <>
//       {/* Header */}
//       <header className="sticky top-0 z-40 bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg">
//         <div className="p-2 md:p-6 flex items-center justify-between text-white">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => navigate(-1)}
//               className="p-2 hover:bg-emerald-600 rounded-lg transition-colors"
//             >
//               <ArrowLeft size={24} />
//             </button>
//             <div>
//               <p className="text-sm text-emerald-100">Loan Details</p>
//               <h2 className="text-2xl font-bold">{transaction.borrowerName}</h2>
//             </div>
//           </div>
//           <Link
//             to={`/transaction/${transaction.id}/edit`}
//             className="p-2 hover:bg-emerald-600 rounded-lg transition-colors"
//             aria-label="Edit Transaction"
//           >
//             <Edit size={22} />
//           </Link>
//         </div>
//       </header>

//       <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 p-0 pt-2 md:p-6 pb-1">
//         <div className="max-w-4xl mx-auto space-y-6">

//           {/* Borrower Profile Card */}
//           <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6 flex items-center gap-6 animate-slideIn">
//             {transaction.borrower_photo_url && (
//               <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn">
//                 <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4">
//                   <h3 className="font-bold text-lg text-gray-800">Security / Mortgaged Item</h3>
//                 </div>
//                 <div className="p-6 flex justify-center">
//                   <img
//                     src={transaction.borrower_photo_url}
//                     alt="Mortgaged Item"
//                     className="w-full max-w-xs sm:max-w-md rounded-xl object-cover shadow-md"
//                   />
//                 </div>
//               </div>
//             )}

//             <div className="flex-1 min-w-0">
//               <h3 className="text-2xl font-bold text-gray-900">{transaction.borrowerName}</h3>
//               <div className="flex items-center gap-2 text-gray-600 mt-1">
//                 <Phone size={16} />
//                 <a href={`tel:${transaction.borrowerPhone}`} className="hover:text-emerald-600 transition-colors">
//                   {transaction.borrowerPhone}
//                 </a>
//               </div>

//             </div>
//           </div>

//           {/* Summary Cards Grid */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {/* <p className="font-bold">{formatCurrency(transaction.total_payable)}</p> */}



//             <SummaryCard
//               label="Principal Amount"
//               value={formatCurrency(transaction.amount)}
//               icon={<IndianRupee size={20} />}
//               color="border-blue-500"
//             />



//             <SummaryCard
//               label=" Total AMOUNT"
//               value={formatCurrency(totalPayable)}
//               icon={<IndianRupee size={20} />}
//               color="border-green-500"

//             />
//             <SummaryCard
//               label="Interest Amount"
//               // value={formatCurrency(interestAccrued)}
//               value={formatCurrency(interestAccrued)}
//               icon={<Percent size={20} />}
//               color="border-red-500"
//             />

//             <SummaryCard
//               label="Interest Rate"
//               value={
//                 transaction.interestRate
//                   ? `${transaction.interestRate}% ${transaction.interestPeriod ? `(${transaction.interestPeriod})` : ""}`
//                   : "N/A"
//               }
//               icon={<Percent size={20} />}
//               color="border-purple-500"
//             />
//             {/* <SummaryCard
//               label="Balance Due"
//               value={formatCurrency(outstandingBalance)}
//               icon={<CheckCircle size={20} />}
//               color="border-emerald-500"
//             /> */}
//           </div>








//           {/* idhar se  */}
//           <div className="bg-white p-1 rounded-lg shadow-sm">
//             <h3 className="font-bold mb-3 text-lg text-gray-700 pl-2">Transaction Ledger</h3>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm text-left text-xs gap-0">
//                 <thead className="bg-gray-100 text-gray-600 uppercase">
//                   <tr>
//                     <th className="p-1">Date</th>
//                     <th className="p-1">Particulars</th>
//                     <th className="p-1 text-center">Out</th>
//                     <th className="p-1 text-right">In</th>
//                     <th className="p-1 text-right">Balance</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {historyWithBalance.map((item, index) => (
//                     <tr key={index} className="border-b">
//                       <td className="p-2 text-gray-700">{formatDate(item.date)}</td>
//                       <td className="p-2 text-gray-800">{item.particulars}</td>
//                       <td className="p-2 text-right text-red-600">{item.debit ? formatCurrency(item.debit) : '-'}</td>
//                       <td className="p-2 text-right text-green-600">{item.credit ? formatCurrency(item.credit) : '-'}</td>
//                       <td className="p-2 text-right font-semibold text-gray-900">{formatCurrency(item.balance)}</td>
//                     </tr>
//                   ))}
//                 </tbody>

//                 <tfoot className="border-t-2 border-gray-300 font-medium">
//                   {interestAccrued > 0 && (
//                     <tr className="text-gray-700">
//                       <td colSpan={4} className="p-2 text-right font-bold text-base">Interest Till Date</td>
//                       <td className="p-2 text-right font-bold text-base">{formatCurrency(interestAccrued)}</td>
//                     </tr>
//                   )}
//                   <tr className="bg-gray-100 text-gray-900">
//                     <td colSpan={4} className="p-2 text-right font-bold text-base">Total Balance</td>
//                     <td className="p-2 text-right font-bold text-base">{formatCurrency(outstandingBalance)}</td>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//           {/* idhar tak add kia hai 14 nov. ko */}



//           {/* Loan Details */}
//           <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn animation-delay-300">
//             <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4">
//               <h3 className="font-bold text-xl text-gray-900">Loan Details</h3>
//             </div>
//             <div className="p-4">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                 <DetailItem icon={<User size={18} />} label="Borrower" value={transaction.borrowerName} />
//                 <DetailItem icon={<Phone size={18} />} label="Phone" value={transaction.borrowerPhone} />
//                 <DetailItem icon={<IndianRupee size={18} />} label="Principal Amount" value={formatCurrency(transaction.amount)} />
//                 <DetailItem
//                   icon={<Percent size={18} />}
//                   label="Interest"
//                   value={transaction.interestRate ? `${transaction.interestRate}% ${transaction.interestPeriod}` : 'N/A'}
//                 />
//                 {transaction.interestType && (
//                   <DetailItem icon={<Info size={18} />} label="Interest Type" value={transaction.interestType} />
//                 )}
//                 <DetailItem icon={<Calendar size={18} />} label="Start Date" value={formatDate(transaction.startDate)} />
//                 <DetailItem icon={<Clock size={18} />} label="Due Date" value={formatDate(transaction.dueDate)
//                 } />


//                 <DetailItem icon={<Landmark size={18} />} label="Payment Type" value={transaction.paymentType} />
//                 {transaction.notes && (
//                   <DetailItem icon={<FileText size={18} />} label="Notes" value={transaction.notes} />
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Security Photo */}
//           {transaction.borrowerPhotoUrl && (
//             <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn animation-delay-300">
//               <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4">
//                 <h3 className="font-bold text-lg text-gray-800">Security / Mortgaged Item</h3>
//               </div>
//               <div className="p-6">
//                 <img
//                   src={transaction.borrowerPhotoUrl}
//                   alt="Mortgaged Item"
//                   className="w-full max-w-sm mx-auto rounded-xl object-contain shadow-lg"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Action Buttons */}
//           {transaction.status !== 'Paid' && (
//             <div className="space-y-3 pt-2 animate-slideIn animation-delay-300">
//               <button
//                 onClick={() => setIsModalOpen(true)}
//                 className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
//               >
//                 <PlusCircle size={20} />
//                 Add Payment Entry
//               </button>
//               <button
//                 onClick={handleMarkAsPaid}
//                 className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
//               >
//                 <CheckCircle size={20} />
//                 Mark as Fully Paid
//               </button>
//               {/* <button
//                 onClick={sendWhatsAppReminder}
//                 className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
//               >
//                 <Send size={20} />
//                 Send WhatsApp Reminder
//               </button> */}

//               <button
//                 onClick={sendWhatsAppReminder}
//                 disabled={!profile}  // block until profile is available
//                 className={`w-full flex items-center justify-center gap-2 py-4 px-6 ${profile ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gray-300"
//                   } text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all`}
//               >
//                 <Send size={20} />
//                 Send WhatsApp Reminder
//               </button>


//             </div>
//           )}
//         </div>
//       </div>

//       {isModalOpen && (
//         <AddPaymentModal
//           onClose={() => setIsModalOpen(false)}
//           onAddPayment={handleAddPayment}
//           maxAmount={outstandingBalance}
//         // ye extra line hai ^
//         />
//       )}

//       <style>{`
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-slideIn {
//           animation: slideIn 0.5s ease-out;
//         }

//         .animation-delay-100 {
//           animation-delay: 0.1s;
//         }

//         .animation-delay-200 {
//           animation-delay: 0.2s;
//         }

//         .animation-delay-300 {
//           animation-delay: 0.3s;
//         }
//       `}</style>
//     </>
//   );
// };

// export default TransactionDetail;





// import React, { useState, useMemo } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// import {
//   ArrowLeft,
//   User,
//   Phone,
//   IndianRupee,
//   Percent,
//   Calendar,
//   FileText,
//   Send,
//   CheckCircle,
//   PlusCircle,
//   Landmark,
//   Clock,
//   Loader,
//   Edit,
//   Info,
//   X,
//   AlertCircle,
// } from "lucide-react";

// import {
//   formatCurrency,
//   formatDate,
//   calculateInterest,
//   calculateLoanTermSummary,
// } from "../constants";
// import { useTransactions } from "../hooks/useTransactions";
// import { useProfile } from "../hooks/useProfile";


// // --------------------------
// // Detail Item Component
// // --------------------------
// const DetailItem = ({ icon, label, value }) => (
//   <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
//     <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-3 flex-shrink-0">
//       {icon}
//     </div>
//     <div className="flex-1 min-w-0">
//       <p className="text-xs font-medium text-gray-600">{label}</p>
//       <p className="text-sm font-bold text-gray-900 break-words mt-1">
//         {value || "-"}
//       </p>
//     </div>
//   </div>
// );


// // --------------------------
// // Add Payment Modal
// // --------------------------
// const AddPaymentModal = ({ onClose, onAddPayment, maxAmount }) => {
//   const { t } = useTranslation();
//   const [amount, setAmount] = useState("");
//   const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     const parsedAmount = parseFloat(amount);

//     if (!amount || parsedAmount <= 0) {
//       setError(t("transactionDetail.modal.errorInvalidAmount"));
//       return;
//     }

//     if (parsedAmount > maxAmount) {
//       setError(
//         `${t("transactionDetail.modal.errorExceedsAmount")} ₹${formatCurrency(
//           maxAmount
//         )}`
//       );
//       return;
//     }

//     setIsSubmitting(true);
//     await onAddPayment(parsedAmount, date);
//     setIsSubmitting(false);
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-emerald-100 animate-slideIn">
//         <div className="flex items-center justify-between mb-6">
//           <h3 className="text-xl font-bold text-gray-800">
//             {t("transactionDetail.modal.title")}
//           </h3>

//           <button
//             onClick={onClose}
//             className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <X size={20} className="text-gray-500" />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           {/* Amount Input */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//               <IndianRupee size={16} className="mr-2 text-emerald-600" />
//               {t("transactionDetail.modal.amountReceived")}
//             </label>

//             <input
//               type="number"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               placeholder={t("transactionDetail.modal.amountPlaceholder")}
//               className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl"
//               required
//             />

//             <p className="text-xs text-gray-500 mt-1">
//               {t("transactionDetail.modal.max")}: {formatCurrency(maxAmount)}
//             </p>
//           </div>

//           {/* Payment Date */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//               <Calendar size={16} className="mr-2 text-emerald-600" />
//               {t("transactionDetail.modal.paymentDate")}
//             </label>

//             <input
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl"
//               required
//             />
//           </div>

//           {/* Error */}
//           {error && (
//             <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
//               <AlertCircle size={16} className="text-red-600" />
//               <p className="text-sm text-red-700">{error}</p>
//             </div>
//           )}

//           {/* Buttons */}
//           <div className="flex gap-2 pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="flex-1 px-4 py-3 bg-gray-100 rounded-xl"
//               disabled={isSubmitting}
//             >
//               {t("transactionDetail.modal.cancel")}
//             </button>

//             <button
//               type="submit"
//               className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl"
//               disabled={isSubmitting}
//             >
//               {isSubmitting
//                 ? t("transactionDetail.modal.adding")
//                 : t("transactionDetail.modal.addPayment")}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };


// // --------------------------
// // Summary Card
// // --------------------------
// const SummaryCard = ({ label, value, icon, color }) => (
//   <div className={`bg-white p-4 rounded-2xl shadow-md border-l-4 ${color}`}>
//     <div className="flex items-center justify-between mb-2">
//       <p className="text-xs font-semibold text-gray-600">{label}</p>
//       <div className="p-2 rounded-lg text-white">{icon}</div>
//     </div>
//     <p className="text-2xl font-bold text-gray-900">{value}</p>
//   </div>
// );


// // --------------------------
// // Main Component
// // --------------------------
// const TransactionDetail = () => {
//   const { t } = useTranslation();
//   const { profile } = useProfile();
//   const loggedInUserName = profile?.full_name || "Your Lender";

//   const { id } = useParams();
//   const navigate = useNavigate();

//   const { getTransactionById, updateTransaction, addPayment, loading } =
//     useTransactions();

//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const transaction = id ? getTransactionById(id) : undefined;

//   // --------------------------
//   // Summary calculations
//   // --------------------------
//   const {
//     totalPaid,
//     interestAccrued,
//     totalInterest,
//     totalPayable,
//     outstandingBalance,
//   } = useMemo(() => {
//     if (!transaction) {
//       return {
//         totalPaid: 0,
//         interestAccrued: 0,
//         totalInterest: 0,
//         totalPayable: 0,
//         outstandingBalance: 0,
//       };
//     }

//     const totalPaid = transaction.payments.reduce((sum, p) => sum + p.amount, 0);

//     const summary = calculateLoanTermSummary(
//       transaction.amount,
//       transaction.interestRate,
//       transaction.interestType,
//       transaction.interestPeriod,
//       transaction.startDate,
//       transaction.dueDate || transaction.due_date
//     );

//     const interestAccrued = summary.totalInterest;
//     const totalInterest = summary.totalInterest;
//     const totalPayable = summary.totalPayable;
//     const outstandingBalance = totalPayable - totalPaid;

//     return {
//       totalPaid,
//       interestAccrued,
//       totalInterest,
//       totalPayable,
//       outstandingBalance,
//     };
//   }, [transaction]);


//   // --------------------------
//   // Ledger
//   // --------------------------
//   const historyWithBalance = useMemo(() => {
//     if (!transaction) return [];

//     const rawHistory = [
//       {
//         date: transaction.startDate,
//         particulars: t("transactionDetail.ledger.loanDisbursed"),
//         debit: transaction.amount,
//         credit: null,
//       },

//       ...transaction.payments.map((p) => ({
//         date: p.date,
//         particulars: t("transactionDetail.ledger.paymentReceived"),
//         debit: null,
//         credit: p.amount,
//       })),
//     ];

//     const sorted = rawHistory.sort(
//       (a, b) => new Date(a.date) - new Date(b.date)
//     );

//     let paidTillNow = 0;
//     let processed = [];

//     for (const item of sorted) {
//       if (item.credit) paidTillNow += item.credit;

//       const balance =
//         transaction.amount +
//         calculateInterest(transaction, new Date(item.date)) -
//         paidTillNow;

//       processed.push({ ...item, balance });
//     }

//     return processed;
//   }, [transaction, t]);


//   // --------------------------
//   // Loading
//   // --------------------------
//   if (loading) {
//     return (
//       <div className="h-screen flex items-center justify-center">
//         <p>{t("transactionDetail.status.loading")}</p>
//       </div>
//     );
//   }

//   // --------------------------
//   // Not found
//   // --------------------------
//   if (!transaction) {
//     return (
//       <div className="h-screen flex items-center justify-center">
//         <p>{t("transactionDetail.status.notFound")}</p>
//       </div>
//     );
//   }

//   // --------------------------
//   // WhatsApp Message
//   // --------------------------
//   const sendWhatsAppReminder = () => {
//     const phone = transaction.borrowerPhone?.replace(/\D/g, "");
//     if (!phone) return alert("Invalid phone number");

//     const message = t("transactionDetail.whatsapp.message", {
//       name: transaction.borrowerName,
//       lender: loggedInUserName,
//       balance: formatCurrency(outstandingBalance),
//       amount: formatCurrency(transaction.amount),
//       date: formatDate(transaction.startDate),
//       dueDate: formatDate(transaction.dueDate || transaction.due_date),
//     });

//     window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
//   };



//   const handleMarkAsPaid = async () => {
//     const updatedTransaction = { ...transaction, status: 'Paid' };
//     await updateTransaction(updatedTransaction);
//   };

//   const handleAddPayment = async (amount, date) => {
//     await addPayment(transaction.id, { amount, date });
//     setIsModalOpen(false);
//   };

//   const paidPercentage = transaction.amount + interestAccrued > 0
//     ? Math.round((totalPaid / (transaction.amount + interestAccrued)) * 100)
//     : 0;


//   // --------------------------
//   // Main Layout
//   // --------------------------
//   return (
//     <>
//       {/* HEADER */}
//       <header className="sticky top-0 bg-emerald-600 text-white p-4 flex justify-between">
//         <button onClick={() => navigate(-1)}>
//           <ArrowLeft size={24} />
//         </button>
//         <div>
//           <p className="text-sm">{t("transactionDetail.header.loanDetails")}</p>
//           <h2 className="text-xl font-bold">{transaction.borrowerName}</h2>
//         </div>
//         <Link to={`/transaction/${transaction.id}/edit`}>
//           <Edit size={20} />
//         </Link>
//       </header>


//       {/* PAGE CONTENT */}
//       <div className="p-1 pt-4 space-y-6">

//         {/* Summary Cards */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

//           <SummaryCard
//             label={t("transactionDetail.summary.principalAmount")}
//             value={formatCurrency(transaction.amount)}
//             icon={<IndianRupee size={20} />}
//             color="border-blue-500"
//           />

//           <SummaryCard
//             label={t("transactionDetail.summary.totalAmount")}
//             value={formatCurrency(totalPayable)}
//             icon={<IndianRupee size={20} />}
//             color="border-green-500"
//           />

//           <SummaryCard
//             label={t("transactionDetail.summary.interestAmount")}
//             value={formatCurrency(interestAccrued)}
//             icon={<Percent size={20} />}
//             color="border-red-500"
//           />

//           <SummaryCard
//             label={t("transactionDetail.summary.interestRate")}
//             value={
//               transaction.interestRate
//                 ? `${transaction.interestRate}% (${transaction.interestPeriod})`
//                 : "N/A"
//             }
//             icon={<Percent size={20} />}
//             color="border-purple-500"
//           />
//         </div>


//         {/* Ledger Table */}
//         <div className="bg-white p-4 rounded-xl shadow">
//           <h3 className="font-bold text-lg mb-2">
//             {t("transactionDetail.ledger.title")}
//           </h3>

//           <table className="w-full text-sm">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th>{t("transactionDetail.ledger.date")}</th>
//                 <th>{t("transactionDetail.ledger.particulars")}</th>
//                 <th className="text-center">{t("transactionDetail.ledger.out")}</th>
//                 <th className="text-right">{t("transactionDetail.ledger.in")}</th>
//                 <th className="text-right">{t("transactionDetail.ledger.balance")}</th>
//               </tr>
//             </thead>

//             <tbody>
//               {historyWithBalance.map((item, i) => (
//                 <tr key={i} className="border-b">
//                   <td>{formatDate(item.date)}</td>
//                   <td>{item.particulars}</td>
//                   <td className="text-center text-red-600">
//                     {item.debit ? formatCurrency(item.debit) : "-"}
//                   </td>
//                   <td className="text-right text-green-600">
//                     {item.credit ? formatCurrency(item.credit) : "-"}
//                   </td>
//                   <td className="text-right font-bold">
//                     {formatCurrency(item.balance)}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>

//             <tfoot>
//               <tr className="font-bold">
//                 <td colSpan="4" className="text-right">
//                   {t("transactionDetail.ledger.interestTillDate")}
//                 </td>
//                 <td className="text-right">{formatCurrency(interestAccrued)}</td>
//               </tr>

//               <tr className="font-bold bg-gray-100">
//                 <td colSpan="4" className="text-right">
//                   {t("transactionDetail.ledger.totalBalance")}
//                 </td>
//                 <td className="text-right">{formatCurrency(outstandingBalance)}</td>
//               </tr>
//             </tfoot>
//           </table>
//         </div>


//         {/* Loan Details */}
//         <div className="bg-white rounded-xl shadow p-4">

//           <h3 className="text-lg font-bold mb-3">
//             {t("transactionDetail.header.loanDetails")}
//           </h3>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//             <DetailItem
//               icon={<User size={18} />}
//               label={t("transactionDetail.details.borrower")}
//               value={transaction.borrowerName}
//             />

//             <DetailItem
//               icon={<Phone size={18} />}
//               label={t("transactionDetail.details.phone")}
//               value={transaction.borrowerPhone}
//             />

//             <DetailItem
//               icon={<IndianRupee size={18} />}
//               label={t("transactionDetail.details.principalAmount")}
//               value={formatCurrency(transaction.amount)}
//             />

//             <DetailItem
//               icon={<Percent size={18} />}
//               label={t("transactionDetail.details.interestRate")}
//               value={
//                 transaction.interestRate
//                   ? `${transaction.interestRate}% (${transaction.interestPeriod})`
//                   : "N/A"
//               }
//             />

//             {transaction.interestType && (
//               <DetailItem
//                 icon={<Info size={18} />}
//                 label={t("transactionDetail.details.interestType")}
//                 value={transaction.interestType}
//               />
//             )}

//             <DetailItem
//               icon={<Calendar size={18} />}
//               label={t("transactionDetail.details.startDate")}
//               value={formatDate(transaction.startDate)}
//             />

//             <DetailItem
//               icon={<Clock size={18} />}
//               label={t("transactionDetail.details.dueDate")}
//               value={formatDate(transaction.dueDate)}
//             />

//             <DetailItem
//               icon={<Landmark size={18} />}
//               label={t("transactionDetail.details.paymentType")}
//               value={transaction.paymentType}
//             />

//             {transaction.notes && (
//               <DetailItem
//                 icon={<FileText size={18} />}
//                 label={t("transactionDetail.details.notes")}
//                 value={transaction.notes}
//               />
//             )}
//           </div>
//         </div>


//         {/* ACTION BUTTONS */}
//         {transaction.status !== "Paid" && (
//           <div className="space-y-3">
//             <button
//               onClick={() => setIsModalOpen(true)}
//               className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white py-3 rounded-xl"
//             >
//               <PlusCircle size={20} />
//               {t("transactionDetail.actions.addPaymentEntry")}
//             </button>

//             <button
//               onClick={() => updateTransaction({ ...transaction, status: "Paid" })}
//               className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl"
//             >
//               <CheckCircle size={20} />
//               {t("transactionDetail.actions.markAsPaid")}
//             </button>

//             <button
//               onClick={sendWhatsAppReminder}
//               className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl"
//             >
//               <Send size={20} />
//               {t("transactionDetail.actions.sendWhatsApp")}
//             </button>
//           </div>
//         )}
//       </div>


//       {/* MODAL */}
//       {isModalOpen && (
//         <AddPaymentModal
//           onClose={() => setIsModalOpen(false)}
//           onAddPayment={handleAddPayment}
//           maxAmount={outstandingBalance}
//         // ye extra line hai ^
//         />
//       )}
//     </>
//   );
// };

// export default TransactionDetail;

import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  User,
  Phone,
  IndianRupee,
  Percent,
  Calendar,
  FileText,
  Send,
  CheckCircle,
  PlusCircle,
  Landmark,
  Clock,
  Loader,
  Edit,
  Info,
  X,
  AlertCircle,
} from 'lucide-react';
import { formatCurrency, formatDate, calculateInterest, calculateLoanTermSummary } from '../constants';
import { useProfile } from '../hooks/useProfile';


const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
    <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-3 flex-shrink-0">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-gray-600">{label}</p>
      <p className="text-sm font-bold text-gray-900 break-words mt-1">{value || '-'}</p>
    </div>
  </div>
);

const AddPaymentModal = ({ onClose, onAddPayment, maxAmount }) => {
  const { t } = useTranslation();
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const parsedAmount = parseFloat(amount);

    if (!amount || parsedAmount <= 0) {
      setError(t("transactionDetail.modal.errorInvalidAmount"));
      return;
    }

    if (parsedAmount > maxAmount) {
      setError(`${t("transactionDetail.modal.errorExceedsAmount")} ₹${formatCurrency(
        maxAmount
      )}`);
      return;
    }

    setIsSubmitting(true);
    await onAddPayment(parsedAmount, date);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-emerald-100 animate-slideIn">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800"> {t("transactionDetail.modal.title")}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="paymentAmount" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
              <IndianRupee size={16} className="mr-2 text-emerald-600" />
              {t("transactionDetail.modal.amountReceived")}
            </label>
            <input
              type="number"
              id="paymentAmount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={t("transactionDetail.modal.amountPlaceholder")}
              className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900"
              required
            />
            <p className="text-xs text-gray-500 mt-1">{t("transactionDetail.modal.max")}: {formatCurrency(maxAmount)}</p>
          </div>

          <div>
            <label htmlFor="paymentDate" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
              <Calendar size={16} className="mr-2 text-emerald-600" />
              {t("transactionDetail.modal.paymentDate")}
            </label>
            <input
              type="date"
              id="paymentDate"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
              <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
              disabled={isSubmitting}
            >
              {t("transactionDetail.modal.cancel")}
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader className="animate-spin" size={18} />}
              {isSubmitting ? t("transactionDetail.modal.adding") : t("transactionDetail.modal.addPayment")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const SummaryCard = ({ label, value, icon, color }) => (
  <div className={`bg-white rounded-2xl p-4 shadow-md border-l-4 hover:shadow-lg transition-all ${color}`}>
    <div className="flex items-center justify-between mb-2">
      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{label}</p>
      <div className={`p-2 rounded-lg text-white`} style={{ backgroundColor: color.split('-')[1] }}>
        {icon}
      </div>
    </div>
    <p className="text-2xl font-bold text-gray-900">{value}</p>
  </div>
);

const TransactionDetail = () => {
  const { t } = useTranslation();
  const { profile } = useProfile();
  const loggedInUserName = profile?.full_name || "your lender";


  const { id } = useParams();
  const navigate = useNavigate();
  const { getTransactionById, updateTransaction, addPayment, loading } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const transaction = id ? getTransactionById(id) : undefined;






  const { totalPaid, interestAccrued, totalInterest, totalPayable, outstandingBalance } = useMemo(() => {
    if (!transaction) {
      return { totalPaid: 0, interestAccrued: 0, totalInterest: 0, totalPayable: 0, outstandingBalance: 0 };
    }

    const totalPaid = transaction.payments.reduce((sum, p) => sum + p.amount, 0);

    // Use ONLY centralized formula
    const summary = calculateLoanTermSummary(
      transaction.amount,
      transaction.interestRate,
      transaction.interestType,
      transaction.interestPeriod,
      transaction.startDate,
      transaction.dueDate || transaction.due_date
    );

    const interestAccrued = summary.totalInterest;   // FIX HERE
    const totalInterest = summary.totalInterest;
    const totalPayable = summary.totalPayable;

    const outstandingBalance = totalPayable - totalPaid;

    return { totalPaid, interestAccrued, totalInterest, totalPayable, outstandingBalance };
  }, [transaction]);



  const historyWithBalance = useMemo(() => {
    if (!transaction) return [];

    const historyItems = [
      { date: transaction.startDate, particulars: t("transactionDetail.ledger.loanDisbursed"), debit: transaction.amount, credit: null },
      ...transaction.payments.map((p) => ({
        date: p.date,
        particulars: t("transactionDetail.ledger.paymentReceived"),
        debit: null,
        credit: p.amount,
      })),
    ].sort((a, b) => new Date(a.date) - new Date(b.date));

    const processedHistory = [];
    let totalPaymentsSoFar = 0;

    for (const item of historyItems) {
      if (item.credit) {
        totalPaymentsSoFar += item.credit;
      }

      const itemDate = new Date(item.date);
      itemDate.setHours(23, 59, 59, 999);

      const interestAccruedToItemDate = calculateInterest(transaction, itemDate);
      const balance = transaction.amount + interestAccruedToItemDate - totalPaymentsSoFar;

      processedHistory.push({ ...item, balance });
    }

    return processedHistory;
  }, [transaction]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center pb-4">
        <div className="text-center space-y-4">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg animate-pulse"></div>
            <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600"></div>
          </div>
          <p className="text-gray-700 font-semibold">{t("transactionDetail.status.loading")}</p>
        </div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center pb-32">
        <div className="text-center space-y-4">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto" />
          <p className="text-gray-700 font-semibold text-lg">{t("transactionDetail.status.notFound")}</p>
          <button
            onClick={() => navigate('/transactions')}
            className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all"
          >
            Back to Transactions
          </button>
        </div>
      </div>
    );
  }

  const borrowerInitial = transaction.borrowerName ? transaction.borrowerName.charAt(0).toUpperCase() : '?';




  //   const sendWhatsAppReminder = () => {
  //     const cleanPhone = transaction.borrowerPhone?.replace(/\D/g, '');

  //     if (!cleanPhone) {
  //       alert("Invalid phone number for WhatsApp!");
  //       return;
  //     }

  //     const lenderName = loggedInUserName;  // already safely resolved above

  //     const message = `Hi ${transaction.borrowerName}, this is a friendly reminder from ${lenderName}. You have an outstanding balance of ${formatCurrency(outstandingBalance)} for your loan of ${formatCurrency(transaction.amount)} taken on ${formatDate(transaction.startDate)}. Your due date is ${formatDate(transaction.dueDate || transaction.due_date)}. Please make the payment on time. 🙏`;

  //     const encodedMessage = encodeURIComponent(message);
  //     window.open(`https://wa.me/${cleanPhone}?text=${encodedMessage}`, '_blank');
  //   };
  const sendWhatsAppReminder = () => {
    const phone = transaction.borrowerPhone?.replace(/\D/g, "");
    if (!phone) return alert("Invalid phone number");

    const message = t("transactionDetail.whatsapp.message", {
      name: transaction.borrowerName,
      lender: loggedInUserName,
      balance: formatCurrency(outstandingBalance),
      amount: formatCurrency(transaction.amount),
      date: formatDate(transaction.startDate),
      dueDate: formatDate(transaction.dueDate || transaction.due_date),
    });

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
  };




  const handleMarkAsPaid = async () => {
    const updatedTransaction = { ...transaction, status: 'Paid' };
    await updateTransaction(updatedTransaction);
  };

  const handleAddPayment = async (amount, date) => {
    await addPayment(transaction.id, { amount, date });
    setIsModalOpen(false);
  };

  const paidPercentage = transaction.amount + interestAccrued > 0
    ? Math.round((totalPaid / (transaction.amount + interestAccrued)) * 100)
    : 0;






  const principalAmount = Number(transaction.amount) || 0;
  const interestAmount = Number(interestAccrued) || 0;
  const totalAmount = principalAmount + interestAmount;

  const interestRate = transaction.interestRate ?? transaction.interest_rate ?? null;
  const interestPeriod = transaction.interestPeriod ?? transaction.interest_period ?? null;

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg">
        <div className="p-2 md:p-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-emerald-600 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <p className="text-sm text-emerald-100">{t("transactionDetail.header.loanDetails")}</p>
              <h2 className="text-2xl font-bold">{transaction.borrowerName}</h2>
            </div>
          </div>
          <Link
            to={`/transaction/${transaction.id}/edit`}
            className="p-2 hover:bg-emerald-600 rounded-lg transition-colors"
            aria-label="Edit Transaction"
          >
            <Edit size={22} />
          </Link>
        </div>
      </header>

      <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 p-0 pt-2 md:p-6 pb-1">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* Borrower Profile Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6 flex items-center gap-6 animate-slideIn">
            {transaction.borrower_photo_url && (
              <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn">
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4">
                  <h3 className="font-bold text-lg text-gray-800">Security / Mortgaged Item</h3>
                </div>
                <div className="p-6 flex justify-center">
                  <img
                    src={transaction.borrower_photo_url}
                    alt="Mortgaged Item"
                    className="w-full max-w-xs sm:max-w-md rounded-xl object-cover shadow-md"
                  />
                </div>
              </div>
            )}

            <div className="flex-1 min-w-0">
              <h3 className="text-2xl font-bold text-gray-900">{transaction.borrowerName}</h3>
              <div className="flex items-center gap-2 text-gray-600 mt-1">
                <Phone size={16} />
                <a href={`tel:${transaction.borrowerPhone}`} className="hover:text-emerald-600 transition-colors">
                  {transaction.borrowerPhone}
                </a>
              </div>

            </div>
          </div>

          {/* Summary Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* <p className="font-bold">{formatCurrency(transaction.total_payable)}</p> */}



            <SummaryCard
              label={t("transactionDetail.summary.principalAmount")}
              value={formatCurrency(transaction.amount)}
              icon={<IndianRupee size={20} />}
              color="border-blue-500"
            />



            <SummaryCard
              label={t("transactionDetail.summary.totalAmount")}
              value={formatCurrency(totalPayable)}
              icon={<IndianRupee size={20} />}
              color="border-green-500"

            />
            <SummaryCard
              label={t("transactionDetail.summary.interestAmount")}
              // value={formatCurrency(interestAccrued)}
              value={formatCurrency(interestAccrued)}
              icon={<Percent size={20} />}
              color="border-red-500"
            />

            <SummaryCard
              label={t("transactionDetail.summary.interestRate")}
              value={
                transaction.interestRate
                  ? `${transaction.interestRate}% ${transaction.interestPeriod ? `(${transaction.interestPeriod})` : ""}`
                  : "N/A"
              }
              icon={<Percent size={20} />}
              color="border-purple-500"
            />
            {/* <SummaryCard
              label="Balance Due"
              value={formatCurrency(outstandingBalance)}
              icon={<CheckCircle size={20} />}
              color="border-emerald-500"
            /> */}
          </div>








          {/* idhar se  */}
          <div className="bg-white p-1 rounded-lg shadow-sm">
            <h3 className="font-bold mb-3 text-lg text-gray-700 pl-2">{t("transactionDetail.ledger.title")}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-xs gap-0">
                <thead className="bg-gray-100 text-gray-600 uppercase">
                  <tr>
                    <th className="p-1">{t("transactionDetail.ledger.date")}</th>
                    <th className="p-1">{t("transactionDetail.ledger.particulars")}</th>
                    <th className="p-1 text-center">{t("transactionDetail.ledger.out")}</th>
                    <th className="p-1 text-right">{t("transactionDetail.ledger.in")}</th>
                    <th className="p-1 text-right">{t("transactionDetail.ledger.balance")}</th>
                  </tr>
                </thead>
                <tbody>
                  {historyWithBalance.map((item, index) => (
                    <tr key={index} className="border-b">
                      <td className="p-2 text-gray-700">{formatDate(item.date)}</td>
                      <td className="p-2 text-gray-800">{item.particulars}</td>
                      <td className="p-2 text-right text-red-600">{item.debit ? formatCurrency(item.debit) : '-'}</td>
                      <td className="p-2 text-right text-green-600">{item.credit ? formatCurrency(item.credit) : '-'}</td>
                      <td className="p-2 text-right font-semibold text-gray-900">{formatCurrency(item.balance)}</td>
                    </tr>
                  ))}
                </tbody>

                <tfoot className="border-t-2 border-gray-300 font-medium">
                  {interestAccrued > 0 && (
                    <tr className="text-gray-700">
                      <td colSpan={4} className="p-2 text-right font-bold text-base"> {t("transactionDetail.ledger.interestTillDate")}</td>
                      <td className="p-2 text-right font-bold text-base">{formatCurrency(interestAccrued)}</td>
                    </tr>
                  )}
                  <tr className="bg-gray-100 text-gray-900">
                    <td colSpan={4} className="p-2 text-right font-bold text-base">{t("transactionDetail.ledger.totalBalance")}</td>
                    <td className="p-2 text-right font-bold text-base">{formatCurrency(outstandingBalance)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
          {/* idhar tak add kia hai 14 nov. ko */}



          {/* Loan Details */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn animation-delay-300">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4">
              <h3 className="font-bold text-xl text-gray-900">{t("transactionDetail.header.loanDetails")}</h3>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <DetailItem icon={<User size={18} />} label={t("transactionDetail.details.borrower")} value={transaction.borrowerName} />
                <DetailItem icon={<Phone size={18} />} label={t("transactionDetail.details.phone")} value={transaction.borrowerPhone} />
                <DetailItem icon={<IndianRupee size={18} />} label={t("transactionDetail.details.principalAmount")} value={formatCurrency(transaction.amount)} />
                <DetailItem
                  icon={<Percent size={18} />}
                  label={t("transactionDetail.details.interestRate")}
                  value={transaction.interestRate ? `${transaction.interestRate}% ${transaction.interestPeriod}` : 'N/A'}
                />
                {transaction.interestType && (
                  <DetailItem icon={<Info size={18} />} label={t("transactionDetail.details.interestType")} value={transaction.interestType} />
                )}
                <DetailItem icon={<Calendar size={18} />} label={t("transactionDetail.details.startDate")} value={formatDate(transaction.startDate)} />
                <DetailItem icon={<Clock size={18} />} label={t("transactionDetail.details.dueDate")} value={formatDate(transaction.dueDate)
                } />


                <DetailItem icon={<Landmark size={18} />} label={t("transactionDetail.details.paymentType")} value={transaction.paymentType} />
                {transaction.notes && (
                  <DetailItem icon={<FileText size={18} />} label={t("transactionDetail.details.notes")} value={transaction.notes} />
                )}
              </div>
            </div>
          </div>

          {/* Security Photo */}
          {transaction.borrowerPhotoUrl && (
            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn animation-delay-300">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4">
                <h3 className="font-bold text-lg text-gray-800">Security / Mortgaged Item</h3>
              </div>
              <div className="p-6">
                <img
                  src={transaction.borrowerPhotoUrl}
                  alt="Mortgaged Item"
                  className="w-full max-w-sm mx-auto rounded-xl object-contain shadow-lg"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {outstandingBalance > 0 && (
            <div className="space-y-3 pt-2 animate-slideIn animation-delay-300">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                <PlusCircle size={20} />
                {t("transactionDetail.actions.addPaymentEntry")}
              </button>
              <button
                onClick={handleMarkAsPaid}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                <CheckCircle size={20} />
                {t("transactionDetail.actions.markAsPaid")}
              </button>
              {/* <button
                onClick={sendWhatsAppReminder}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                <Send size={20} />
                Send WhatsApp Reminder
              </button> */}

              <button
                onClick={sendWhatsAppReminder}
                disabled={!profile}  // block until profile is available
                className={`w-full flex items-center justify-center gap-2 py-4 px-6 ${profile ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gray-300"
                  } text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all`}
              >
                <Send size={20} />
                {t("transactionDetail.actions.sendWhatsApp")}
              </button>


            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <AddPaymentModal
          onClose={() => setIsModalOpen(false)}
          onAddPayment={handleAddPayment}
          maxAmount={outstandingBalance}
        // ye extra line hai ^
        />
      )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }

        .animation-delay-100 {
          animation-delay: 0.1s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </>
  );
};

export default TransactionDetail;
