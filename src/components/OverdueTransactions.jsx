// import React, { useMemo } from "react";
// import { useTransactions } from "../hooks/useTransactions";
// import TransactionCard from "./TransactionCard";
// import { CalendarX } from "lucide-react";
// import { useTranslation } from "react-i18next"; 

// const OverdueTransactions = () => {

//       const { t } = useTranslation(); // ✅ ADDED
//     const { transactions, loading } = useTransactions();

//     const overdueList = useMemo(() => {
//         const today = new Date();

//         return transactions.filter((t) => {
//             if (!t.dueDate) return false;

//             const dueDate = new Date(t.dueDate);

//             return (
//                 (t.status === "Pending" || t.status === "Overdue") &&
//                 dueDate < today
//             );
//         });
//     }, [transactions]);

//     if (loading) {
//         return (
//             <div className="p-6 text-center text-gray-600 font-semibold">
//                 Loading overdue payments...
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen p-6 bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20">
//             <div className="max-w-3xl mx-auto space-y-6">

//                 <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//                     <CalendarX className="text-red-600" size={30} />
//                     Overdue Payments
//                 </h1>

//                 {overdueList.length > 0 ? (
//                     overdueList.map((t) => (
//                         <TransactionCard key={t.id} transaction={t} />
//                     ))
//                 ) : (
//                     <div className="text-center bg-white border border-emerald-200 p-10 rounded-2xl shadow-md">
//                         <CalendarX size={50} className="mx-auto text-red-500 mb-4" />
//                         <h3 className="text-xl font-bold text-gray-800 mb-2">
//                             No Overdue Payments 🎯
//                         </h3>
//                         <p className="text-gray-600">
//                             Great job! All payments are up to date.
//                         </p>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default OverdueTransactions;



import React, { useMemo } from "react";
import { useTransactions } from "../hooks/useTransactions";
import TransactionCard from "./TransactionCard";
import { CalendarX } from "lucide-react";
import { useTranslation } from "react-i18next";

const OverdueTransactions = () => {
    const { t } = useTranslation();
    const { transactions, loading } = useTransactions();

    const overdueList = useMemo(() => {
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

    if (loading) {
        return (
            <div className="p-6 text-center text-gray-600 font-semibold">
                {t("overdue.loading")}
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20">
            <div className="max-w-3xl mx-auto space-y-6">

                {/* Page Title */}
                <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <CalendarX className="text-red-600" size={30} />
                    {t("overdue.title")}
                </h1>

                {/* Overdue List */}
                {overdueList.length > 0 ? (
                    overdueList.map((t) => (
                        <TransactionCard key={t.id} transaction={t} />
                    ))
                ) : (
                    <div className="text-center bg-white border border-emerald-200 p-10 rounded-2xl shadow-md">
                        <CalendarX size={50} className="mx-auto text-red-500 mb-4" />

                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            {t("overdue.noOverdueTitle")}
                        </h3>

                        <p className="text-gray-600">
                            {t("overdue.noOverdueSub")}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OverdueTransactions;

