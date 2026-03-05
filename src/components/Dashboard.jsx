// import React, { useMemo } from 'react';
// import { useTransactions } from '../hooks/useTransactions';
// import { useProfile } from '../hooks/useProfile';
// // import StatCard from './StatCard';
// import StatCard from "../components/StatCard"; // (your stat card component)
// import {
//   ArrowUpRight,
//   ArrowDownLeft,
//   AlertTriangle,
//   Clock,
//   TrendingUp,
//   Calendar,
//   DollarSign,
//   Plus,
//   Filter,
//   Download,
//   Eye,
//   Zap,
//   Target,
//   Award
// } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import TransactionCard from './TransactionCard';
// import { formatCurrency, calculateInterest, calculateLoanTermSummary } from '../constants';

// const Dashboard = () => {
//   const { transactions, loading } = useTransactions();
//   const { profile, loading: profileLoading } = useProfile();

//   // const stats = useMemo(() => {
//   //   const totalLent = transactions.reduce((sum, t) => sum + t.amount, 0);
//   //   const totalReceived = transactions.reduce((sum, t) => {
//   //     const paidAmount = t.payments.reduce((paySum, p) => paySum + p.amount, 0);
//   //     return sum + paidAmount;
//   //   }, 0);
//   //   const totalInterestAccrued = transactions.reduce((sum, t) => sum + calculateInterest(t), 0);
//   //   const pendingDues = totalLent + totalInterestAccrued - totalReceived;
//   //   const activeLoans = transactions.filter(t => t.status === 'Pending' || t.status === 'Overdue').length;
//   //   const completedLoans = transactions.filter(t => t.status === 'Completed').length;

//   //   return { totalLent, totalReceived, pendingDues, totalInterestAccrued, activeLoans, completedLoans };
//   // }, [transactions]);



//   const stats = useMemo(() => {
//     if (!transactions || transactions.length === 0) {
//       return {
//         totalLent: 0,
//         totalReceived: 0,
//         pendingDues: 0,
//         totalInterestAccrued: 0,
//         activeLoans: 0,
//         completedLoans: 0,
//       };
//     }

//     const totalLent = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);

//     const totalReceived = transactions.reduce((sum, t) => {
//       const paidAmount = (t.payments || []).reduce((paySum, p) => paySum + (p.amount || 0), 0);
//       return sum + paidAmount;
//     }, 0);

//     // ✅ Calculate total interest across all loans using your loan summary calculator
//     const totalInterestAccrued = transactions.reduce((sum, t) => {
//       const summary = calculateLoanTermSummary(
//         t.amount || 0,
//         t.interestRate || 0,
//         t.interestType,
//         t.interestPeriod,
//         t.startDate,
//         t.dueDate,
//       );
//       return sum + (summary.totalInterest || 0);
//     }, 0);

//     const pendingDues = totalLent + totalInterestAccrued - totalReceived;

//     const activeLoans = transactions.filter(
//       (t) => t.status === "Pending" || t.status === "Overdue"
//     ).length;

//     const completedLoans = transactions.filter((t) => t.status === "Paid" || t.status === "Completed").length;

//     return {
//       totalLent,
//       totalReceived,
//       pendingDues,
//       totalInterestAccrued,
//       activeLoans,
//       completedLoans,
//     };
//   }, [transactions]);

//   const overduePayments = useMemo(() => {
//     const today = new Date();

//     return transactions.filter((t) => {
//       if (!t.dueDate) return false;

//       const dueDate = new Date(t.dueDate);

//       // Overdue ka logic:
//       // 1. Status Pending ho ya Overdue ho
//       // 2. Due date aaj se pehle ka ho
//       return (
//         (t.status === "Pending" || t.status === "Overdue") &&
//         dueDate < today
//       );
//     });
//   }, [transactions]);

//   // const upcomingPayments = useMemo(() => {
//   //   const today = new Date();
//   //   const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
//   //   return transactions.filter((t) => {
//   //     if (t.status === 'Pending' || t.status === 'Overdue') {
//   //       const dueDate = new Date(t.dueDate);
//   //       return dueDate >= today && dueDate <= nextWeek;
//   //     }
//   //     return false;
//   //   });
//   // }, [transactions]);


//   const upcomingPayments = useMemo(() => {
//     const today = new Date();
//     const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

//     return transactions.filter((t) => {
//       const dueDate = new Date(t.dueDate);
//       if (!dueDate) return false;
//       // const dueDate = t.dueDate;


//       return (
//         (t.status === "Pending" || t.status === "Overdue") &&
//         dueDate >= today &&
//         dueDate <= nextWeek
//       );
//     });
//   }, [transactions]);





//   if (loading || profileLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen pb-32">
//         <div className="text-center space-y-6">
//           <div className="relative w-16 h-16 mx-auto">
//             <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg animate-pulse"></div>
//             <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600"></div>
//           </div>
//           <p className="text-gray-700 font-semibold text-lg">Loading your dashboard...</p>
//           <p className="text-gray-500 text-sm">Fetching your latest data</p>
//         </div>
//       </div>
//     );
//   }

//   const greetingName = profile?.full_name ? profile.full_name.split(' ')[0] : 'User';
//   const currentHour = new Date().getHours();
//   const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 17 ? 'Good Afternoon' : 'Good Evening';

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20  md:p-6 lg:p-6 pb-4 ">
//       <div className="max-w-7xl mx-auto space-y-7">

//         {/* Enhanced Header Section */}
//         <div className="relative overflow-hidden">
//           {/* Animated Background Elements */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#0d9488] rounded-2xl  opacity-90"></div>
//           <div className="absolute inset-0 opacity-20">
//             <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
//             <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
//           </div>

//           <div className="relative px-6 md:px-8 py-2 md:py-10 text-white -mt-1 rounded-3xl shadow-xl">
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
//               <div className="space-y-0">
//                 <div className="flex items-center space-x-3 pt-2">
//                   {/* <div className="text-4xl">👋</div> */}
//                   <h1 className="text-3xl md:text-4xl font-bold">
//                     {greeting}, <span className="text-emerald-100">{greetingName}!</span>
//                   </h1>
//                 </div>
//                 <p className="text-emerald-100 text-base md:text-lg flex items-center space-x-2 p-2 -ml-3 mb-1">
//                   <Zap size={30} className=' '/>
//                   <span className='mt-2'>Here's your lending portfolio overview</span>
//                 </p>
//               </div>


//             </div>
//           </div>
//         </div>

//         {/* Main Stats Grid - Enhanced with Green-Teal */}
//         <div
//           className="
//   grid 
//   grid-cols-2 
//   sm:grid-cols-4 
//   gap-4
//   sm:gap-3 
//   mb-6
//   text-xs

//   [&>div]:h-24 
//   sm:[&>div]:h-28

//   [&>div]:p-3
//   pt-2 
//   sm:[&>div]:p-4

//   [&>div>*]:text-xs 
//   sm:[&>div>*]:text-xs

//   [&>div>div:nth-child(1)]:text-[11px]

//   /* VALUE FONT SMALL HERE ↓ */
//   [&>div>div:nth-child(2)]:text-xs
//   sm:[&>div>div:nth-child(2)]:text-xs

//   [&>div>div:nth-child(3)]:text-[10px] 
//   sm:[&>div>div:nth-child(3)]:text-xs

//   [&>div]:flex 
//   [&>div]:flex-col 
//   [&>div]:justify-center
// ">


//           <StatCard
//             title="Total Lent"


//             value={formatCurrency(stats.totalLent, { maximumFractionDigits: 0 })}
//             color="border-[#059669]"
//             subtext={`${stats.activeLoans} active`}
//             trend={2}
//             compact
//           />
//           <StatCard
//             title="Total Received"
//             value={formatCurrency(stats.totalReceived, { maximumFractionDigits: 0 })}
//             color="border-[#14b8a6]"
//             subtext={`${stats.completedLoans} completed`}
//             trend={8}
//             compact
//           />
//           <StatCard
//             title="Pending Dues"
//             value={formatCurrency(stats.pendingDues, { maximumFractionDigits: 0 })}
//             color="border-[#f59e0b]"
//             subtext={`${overduePayments.length} overdue`}
//             trend={-3}
//             compact
//           />
//           <StatCard
//             title="Interest Earned"
//             value={formatCurrency(stats.totalInterestAccrued, { maximumFractionDigits: 0 })}
//             color="border-[#059669]"
//             subtext="Total interest"
//             trend={15}
//             compact
//           />
//         </div>

//         {/* Alert Section - Enhanced */}
//         {overduePayments.length > 0 && (
//           <div className="relative overflow-hidden bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 rounded-2xl p-4 shadow-md animate-slideIn ">
//             <div className="absolute -right-10 -top-10 w-30 h-30 bg-red-500/10 rounded-full blur-2xl"></div>
//             <div className="relative flex items-start gap-2">
//               <div className="flex-shrink-0 p-2 bg-red-100 rounded-xl">
//                 <AlertTriangle className="h-6 w-6 text-red-600" />
//               </div>
//               <div className="flex-1">
//                 <h3 className="text-red-900 font-bold text-lg mb-1">
//                 Overdue Payments Alert
//                 </h3>
//                 <p className="text-red-700 text-sm mb-3">
//                   You have <span className="font-bold">{overduePayments.length}</span> overdue payment{overduePayments.length > 1 ? 's' : ''} requiring immediate attention. Please take action to avoid late fees.
//                 </p>
//                 <Link
//                   to="/overdue"
//                   className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 hover:scale-105"
//                 >
//                   View Overdue <Eye size={16} />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Two Column Layout - Enhanced */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//           {/* Upcoming Payments - Enhanced */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-2xl shadow-lg p-2 border border-emerald-100 overflow-hidden min-h-[580px]">
//               {/* Header with Icon */}
//               <div className="flex items-center justify-between -mb-4 ">
//                 <div className="flex items-center gap-3">
//                   <div className="p-3 bg-gradient-to-br from-emerald-100 mb-8 to-teal-100 rounded-xl">
//                     <Clock size={24} className="text-emerald-600" />
//                   </div>
//                   <div className='mb-8'>
//                     <h3 className="text-xl font-bold text-gray-800">Upcoming Payments</h3>
//                     <p className="text-sm text-gray-500">Due in the next 7 days</p>
//                   </div>
//                 </div>
//                 {/* <span className="text-sm text-emerald-700 bg-emerald-50 px-4 py-1 -mt-7 rounded-full font-semibold border border-emerald-200 text-center">
//                   📅 Next 7 days
//                 </span> */}
//               </div>

//               <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1 " style={{
//                 scrollbarWidth: 'thin',
//                 scrollbarColor: '#10b981 #f0fdf4'
//               }}>
//                 {upcomingPayments.length > 0 ? (
//                   upcomingPayments.map((t) => {
//                     const summary = calculateLoanTermSummary(
//                       t.amount,
//                       t.interestRate,
//                       t.interestType,
//                       t.interestPeriod,
//                       t.startDate,
//                       t.dueDate
//                     );

//                     return (
//                       <TransactionCard
//                         key={t.id}
//                         transaction={{
//                           ...t,
//                           interestAccrued: summary.totalInterest,
//                           totalPayable: summary.totalPayable
//                         }}
//                         showBadge={true}
//                       />
//                     );
//                   })
//                 )
//                   : (
//                     <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 text-center p-12 rounded-2xl border-2 border-dashed border-emerald-200">
//                       <div className="absolute inset-0 opacity-10">
//                         <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-3xl"></div>
//                       </div>
//                       <div className="relative space-y-4">
//                         <Calendar className="h-20 w-20 text-emerald-400 mx-auto" />
//                         <div>
//                           <p className="text-gray-800 font-bold text-xl mb-1">
//                             All Clear! 🎉
//                           </p>
//                           <p className="text-gray-600 text-sm">
//                             No payments due in the next 7 days. Keep up the great work!
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//               </div>
//             </div>
//           </div>

//           {/* Sidebar - Quick Actions & Summary */}
//           <div className="space-y-6">



//             {/* Portfolio Summary Card - Enhanced */}
//             <div className="relative overflow-hidden bg-gradient-to-br from-[#059669] via-[#0d9488] to-[#14b8a6] rounded-2xl shadow-xl p-4 text-white border border-emerald-400/30">
//               {/* Animated Background */}
//               <div className="absolute inset-0 opacity-10">
//                 <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
//               </div>

//               <div className="relative space-y-4">
//                 <div className="flex items-center gap-2 mb-4">
//                   <Target className="text-emerald-100" size={24} />
//                   <h3 className="text-lg font-bold">Portfolio Summary</h3>



//                 </div>

//                 {/* Stats */}
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center pb-3 border-b border-emerald-400/20 hover:border-emerald-400/50 transition-colors">
//                     <span className="text-emerald-100 text-sm font-medium flex items-center gap-2">
//                       <span className="w-2 h-2 bg-emerald-200 rounded-full"></span>
//                       Active Loans
//                     </span>
//                     <span className="text-3xl font-bold text-emerald-100">{stats.activeLoans}</span>
//                   </div>
//                   <div className="flex justify-between items-center pb-3 border-b border-emerald-400/20 hover:border-emerald-400/50 transition-colors">
//                     <span className="text-emerald-100 text-sm font-medium flex items-center gap-2">
//                       <span className="w-2 h-2 bg-teal-200 rounded-full"></span>
//                       Completed
//                     </span>
//                     <span className="text-3xl font-bold text-teal-100">{stats.completedLoans}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-emerald-100 text-sm font-medium flex items-center gap-2">
//                       <Award size={16} />
//                       Success Rate
//                     </span>
//                     <div className="text-right">
//                       <span className="text-3xl font-bold">
//                         {transactions.length > 0
//                           ? Math.round((stats.completedLoans / transactions.length) * 100)
//                           : 0}%
//                       </span>
//                       <p className="text-xs text-emerald-200">Great progress!</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Recent Activity Preview - Enhanced */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <div className="flex items-center justify-between mb-6">
//             <div className="flex items-center gap-3">
//               <div className="p-3 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl">
//                 <TrendingUp size={24} className="text-emerald-600" />
//               </div>
//               <div>
//                 <h3 className="text-xl font-bold text-gray-800">Recent Activity</h3>
//                 <p className="text-xs text-gray-500">Latest transactions</p>
//               </div>
//             </div>
//             <Link
//               to="/transactions"
//               className="text-emerald-600 hover:text-emerald-700 font-bold text-sm hover:bg-emerald-50 px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-1"
//             >
//               View All <ArrowUpRight size={16} />
//             </Link>
//           </div>
//           <div className="space-y-3">
//             {transactions.length > 0 ? (
//               transactions.slice(0, 3).map((transaction) => (
//                 <TransactionCard
//                   key={transaction.id}
//                   transaction={transaction}
//                   compact={true}
//                 />
//               ))
//             ) : (
//               <p className="text-center text-gray-500 py-8">No recent transactions</p>
//             )}
//           </div> */}
//         {/* </div> */}
//       </div>

//       {/* Custom Animations & Scrollbar */}
//       <style >{`
//         @keyframes blob {
//           0% { transform: translate(0px, 0px) scale(1); }
//           33% { transform: translate(30px, -50px) scale(1.1); }
//           66% { transform: translate(-20px, 20px) scale(0.9); }
//           100% { transform: translate(0px, 0px) scale(1); }
//         }

//         @keyframes slideIn {
//           from {
//             transform: translateX(-100%);
//             opacity: 0;
//           }
//           to {
//             transform: translateX(0);
//             opacity: 1;
//           }
//         }

//         .animate-blob {
//           animation: blob 7s infinite;
//         }

//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }

//         .animate-slideIn {
//           animation: slideIn 0.5s ease-out;
//         }

//         .custom-scrollbar::-webkit-scrollbar {
//           width: 6px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: #f0fdf4;
//           border-radius: 10px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background: linear-gradient(180deg, #059669 0%, #14b8a6 100%);
//           border-radius: 10px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//           background: linear-gradient(180deg, #047857 0%, #0d9488 100%);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Dashboard;





import React, { useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useProfile } from '../hooks/useProfile';
import StatCard from "../components/StatCard";
import {
  ArrowUpRight,
  ArrowDownLeft,
  AlertTriangle,
  Clock,
  TrendingUp,
  Calendar,
  DollarSign,
  Plus,
  Filter,
  Download,
  Eye,
  Zap,
  Target,
  Award
} from 'lucide-react';
import { Link } from 'react-router-dom';
import TransactionCard from './TransactionCard';
import { formatCurrency, calculateLoanTermSummary } from '../constants';
import { useTranslation } from "react-i18next";   // ✅ MULTILINGUAL IMPORT ADDED

const Dashboard = () => {
  const { t } = useTranslation(); // ✅ ADDED
  const { transactions, loading } = useTransactions();
  const { profile, loading: profileLoading } = useProfile();

  const stats = useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return {
        totalLent: 0,
        totalReceived: 0,
        pendingDues: 0,
        totalInterestAccrued: 0,
        activeLoans: 0,
        completedLoans: 0,
      };
    }

    const totalLent = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);

    const totalReceived = transactions.reduce((sum, t) => {
      const paidAmount = (t.payments || []).reduce((paySum, p) => paySum + (p.amount || 0), 0);
      return sum + paidAmount;
    }, 0);

    const totalInterestAccrued = transactions.reduce((sum, t) => {
      const summary = calculateLoanTermSummary(
        t.amount || 0,
        t.interestRate || 0,
        t.interestType,
        t.interestPeriod,
        t.startDate,
        t.dueDate,
      );
      return sum + (summary.totalInterest || 0);
    }, 0);

    const pendingDues = totalLent + totalInterestAccrued - totalReceived;

    const activeLoans = transactions.filter(
      (t) => t.status === "Pending" || t.status === "Overdue"
    ).length;

    const completedLoans = transactions.filter((t) => t.status === "Paid" || t.status === "Completed").length;

    return {
      totalLent,
      totalReceived,
      pendingDues,
      totalInterestAccrued,
      activeLoans,
      completedLoans,
    };
  }, [transactions]);

  const overduePayments = useMemo(() => {
    const today = new Date();
    return transactions.filter((t) => {
      if (!t.dueDate) return false;
      const dueDate = new Date(t.dueDate);
      return (
        (t.status === "Pending" || t.status === "Overdue") &&
        dueDate < today
      );
    });
  }, [transactions]);

  const upcomingPayments = useMemo(() => {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

    return transactions.filter((t) => {
      const dueDate = new Date(t.dueDate);
      if (!dueDate) return false;
      return (
        (t.status === "Pending" || t.status === "Overdue") &&
        dueDate >= today &&
        dueDate <= nextWeek
      );
    });
  }, [transactions]);

  if (loading || profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen pb-32">
        <div className="text-center space-y-6">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg animate-pulse"></div>
            <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600"></div>
          </div>
          <p className="text-gray-700 font-semibold text-lg">{t("dashboard.loadingTitle")}</p>
          <p className="text-gray-500 text-sm">{t("dashboard.loadingSubtitle")}</p>
        </div>
      </div>
    );
  }

  const greetingName = profile?.full_name ? profile.full_name.split(' ')[0] : t("User");
  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "dashboard.goodMorning"
      : currentHour < 17
        ? "dashboard.goodAfternoon"
        : "dashboard.goodEvening";

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 md:p-6 lg:p-6 pb-4">
      <div className="max-w-7xl mx-auto space-y-7">

        {/* Greeting Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#0d9488] rounded-2xl opacity-90"></div>

          <div className="relative px-6 md:px-8 py-3 text-white rounded-3xl shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-1">
                <h1 className="text-3xl md:text-4xl font-bold">
                  {t(greeting)}, <span className="text-emerald-100">{greetingName}!</span>
                </h1>

                <p className="text-emerald-100 text-base md:text-lg flex items-center space-x-2 p-2">
                  <Zap size={30} />
                  <span className='mt-1'>{t("dashboard.portfolioOverview")}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-3 mb-6">

          <div className="p-4 rounded-lg border-l-4 border-[#059669] bg-white shadow-sm overflow-hidden">
            <h3 className="text-xs sm:text-sm text-gray-600 mb-1 truncate">{t("dashboard.totalLent")}</h3>
            <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              ₹{Math.round(stats.totalLent)}
            </p>
            <p className="text-xs text-gray-500 mt-1 truncate">{stats.activeLoans} {t("dashboard.active")}</p>
          </div>

          <div className="p-4 rounded-lg border-l-4 border-[#14b8a6] bg-white shadow-sm overflow-hidden">
            <h3 className="text-xs sm:text-sm text-gray-600 mb-1 truncate">{t("dashboard.totalReceived")}</h3>
            <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              ₹{Math.round(stats.totalReceived)}
            </p>
            <p className="text-xs text-gray-500 mt-1 truncate">{stats.completedLoans} {t("dashboard.completed")}</p>
          </div>

          <div className="p-4 rounded-lg border-l-4 border-[#f59e0b] bg-white shadow-sm overflow-hidden">
            <h3 className="text-xs sm:text-sm text-gray-600 mb-1 truncate">{t("dashboard.pendingDues")}</h3>
            <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              ₹{Math.round(stats.pendingDues)}
            </p>
            <p className="text-xs text-gray-500 mt-1 truncate">{overduePayments.length} {t("dashboard.overdue")}</p>
          </div>

          <div className="p-4 rounded-lg border-l-4 border-[#059669] bg-white shadow-sm overflow-hidden">
            <h3 className="text-xs sm:text-sm text-gray-600 mb-1 truncate">{t("dashboard.interestEarned")}</h3>
            <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              ₹{Math.round(stats.totalInterestAccrued)}
            </p>
            <p className="text-xs text-gray-500 mt-1 truncate">{t("dashboard.totalInterest")}</p>
          </div>

        </div>


        {/* Overdue Alert */}
        {overduePayments.length > 0 && (
          <div className="relative overflow-hidden bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 rounded-2xl p-4 shadow-md animate-slideIn">
            <div className="relative flex items-start gap-2">
              <AlertTriangle className="h-6 w-6 text-red-600" />
              <div className="flex-1">
                <h3 className="text-red-900 font-bold text-lg">
                  {t("dashboard.overdueAlertTitle")}
                </h3>

                <p className="text-red-700 text-sm mb-3">
                  {t("dashboard.overdueAlertText", { count: overduePayments.length })}
                </p>

                <Link
                  to="/overdue"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  {t("dashboard.viewOverdue")} <Eye size={16} />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Payments Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-2 border border-emerald-100 overflow-hidden ">

              <div className="flex items-center justify-between ">
                <div className="flex items-center gap-3">
                  <Clock size={28} className="text-emerald-600 mb-3" />
                  <div className='mb-1'>
                    <h3 className="text-xl font-bold text-gray-800">{t("dashboard.upcomingPayments")}</h3>
                    <p className="text-sm text-gray-500">{t("dashboard.next7Days")}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar">

                {upcomingPayments.length > 0 ? (
                  upcomingPayments.map((t) => {
                    const summary = calculateLoanTermSummary(
                      t.amount,
                      t.interestRate,
                      t.interestType,
                      t.interestPeriod,
                      t.startDate,
                      t.dueDate
                    );

                    return (
                      <TransactionCard
                        key={t.id}
                        transaction={{
                          ...t,
                          interestAccrued: summary.totalInterest,
                          totalPayable: summary.totalPayable
                        }}
                        showBadge={true}
                      />
                    );
                  })
                ) : (
                  <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 text-center p-12 rounded-2xl border-2 border-dashed">
                    <Calendar className="h-20 w-20 text-emerald-400 mx-auto" />
                    <p className="text-gray-800 font-bold text-xl mb-1">
                      {t("dashboard.allClear")}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {t("dashboard.noPayments")}
                    </p>
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* Portfolio Summary */}
          <div className="space-y-6">

            <div className="relative overflow-hidden bg-gradient-to-br from-[#059669] via-[#0d9488] to-[#14b8a6] rounded-2xl shadow-xl p-4 text-white">
              <div className="relative space-y-4">

                <div className="flex items-center gap-2 mb-4">
                  <Target size={24} className="text-emerald-100" />
                  <h3 className="text-lg font-bold">{t("dashboard.portfolioSummary")}</h3>
                </div>

                <div className="space-y-3">

                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-sm">{t("dashboard.activeLoans")}</span>
                    <span className="text-3xl font-bold">{stats.activeLoans}</span>
                  </div>

                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-sm">{t("dashboard.completedLoans")}</span>
                    <span className="text-3xl font-bold">{stats.completedLoans}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">{t("dashboard.successRate")}</span>
                    <div className="text-right">
                      <span className="text-3xl font-bold">
                        {transactions.length > 0
                          ? Math.round((stats.completedLoans / transactions.length) * 100)
                          : 0}%
                      </span>
                      <p className="text-xs">{t("dashboard.progress")}</p>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slideIn { animation: slideIn .5s ease-out; }

        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f0fdf4; }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #059669, #14b8a6);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;

