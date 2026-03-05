// import React, { useState, useEffect } from 'react';
// import { useForm, Controller } from 'react-hook-form';
// import { UserCircle, Phone, Percent, Bell, Download, LogOut, Loader, Save, CheckCircle, Settings as SettingsIcon, Database, Shield } from 'lucide-react';
// import { supabase } from '../lib/supabase';
// import { useProfile } from '../hooks/useProfile';
// import { useTransactions } from '../hooks/useTransactions';
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";

// const ToggleSwitch = ({ checked, onChange }) => (
//   <button
//     type="button"
//     onClick={() => onChange(!checked)}
//     className={`${checked ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gray-200'
//       } relative inline-flex items-center h-7 rounded-full w-14 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 shadow-sm hover:shadow-md`}
//     role="switch"
//     aria-checked={checked}
//   >
//     <span
//       className={`${checked ? 'translate-x-7' : 'translate-x-1'
//         } inline-block w-5 h-5 transform bg-white rounded-full transition-all duration-300 shadow-md`}
//     />
//   </button>
// );

// const Settings = () => {
//   const [isSigningOut, setIsSigningOut] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveSuccess, setSaveSuccess] = useState(false);
//   const { profile, updateProfile, loading: profileLoading } = useProfile();
//   const { transactions } = useTransactions();
//   const { register, handleSubmit, reset, control, formState: { isDirty } } = useForm();

//   useEffect(() => {
//     if (profile) {
//       reset(profile);
//     }
//   }, [profile, reset]);

//   const handleSignOut = async () => {
//     setIsSigningOut(true);
//     await supabase.auth.signOut();
//     setIsSigningOut(false);
//   };

//   // const handleBackup = () => {
//   //   const dataStr = JSON.stringify({ transactions, profile }, null, 2);
//   //   const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
//   //   const exportFileDefaultName = `lenden_backup_${new Date().toISOString().split('T')[0]}.json`;
//   //   const linkElement = document.createElement('a');
//   //   linkElement.setAttribute('href', dataUri);
//   //   linkElement.setAttribute('download', exportFileDefaultName);
//   //   linkElement.click();
//   // };




//   // const handleBackup = () => {

//   //   // ================================
//   //   // 🔵 1) CREATE EXCEL (.xlsx)
//   //   // ================================

//   //   const transactionRows = transactions.map((t) => ({
//   //     borrowerName: t.borrowerName,
//   //     amount: t.amount,
//   //     interestRate: t.interestRate,
//   //     interestType: t.interestType,
//   //     interestPeriod: t.interestPeriod,
//   //     startDate: t.startDate,
//   //     dueDate: t.dueDate,
//   //     status: t.status,


//   //     // payments: JSON.stringify(t.payments || []),
//   //   }));

//   //   const sheet = XLSX.utils.json_to_sheet(transactionRows);
//   //   const workbook = XLSX.utils.book_new();
//   //   XLSX.utils.book_append_sheet(workbook, sheet, "Transactions");

//   //   const excelFileName = `lenden_transactions_${new Date()
//   //     .toISOString()
//   //     .split("T")[0]}.xlsx`;

//   //   XLSX.writeFile(workbook, excelFileName);

//   //   // ================================
//   //   // 🔴 2) CREATE PDF (.pdf)
//   //   // ================================

//   //   const pdf = new jsPDF();
//   //   pdf.setFontSize(16);
//   //   pdf.text("Lenden Transaction Backup", 14, 20);

//   //   let y = 35;
//   //   pdf.setFontSize(12);

//   //   transactions.forEach((t, index) => {
//   //     pdf.text(
//   //       `${index + 1}) ${t.borrowerName} — Amount: ₹${t.amount} — Status: ${t.status}`,
//   //       14,
//   //       y
//   //     );
//   //     y += 7;

//   //     pdf.text(`Interest: ${t.interestRate}% | Type: ${t.interestType}`, 14, y);
//   //     y += 7;

//   //     pdf.text(`Start Date: ${t.startDate} | Due Date: ${t.dueDate}`, 14, y);
//   //     y += 7;

//   //     // if (t.payments?.length > 0) {
//   //     //   pdf.text(
//   //     //     `Payments: ${JSON.stringify(t.payments).replace(/,/g, ", ")}`,
//   //     //     14,
//   //     //     y
//   //     //   );
//   //     //   y += 7;
//   //     // }

//   //     y += 5;

//   //     if (y > 270) {
//   //       pdf.addPage();
//   //       y = 20;
//   //     }
//   //   });

//   //   const pdfFileName = `lenden_transactions_${new Date()
//   //     .toISOString()
//   //     .split("T")[0]}.pdf`;

//   //   pdf.save(pdfFileName);
//   // };

//   const handleBackup = () => {

//     // ================================
//     // 🔵 1) CREATE EXCEL (.xlsx)
//     // ================================

//     // 🔥 Transaction rows including payments
//     const transactionRows = transactions.map((t) => ({
//       borrowerName: t.borrowerName,
//       amount: t.amount,
//       interestRate: t.interestRate,
//       interestType: t.interestType,
//       interestPeriod: t.interestPeriod,
//       startDate: t.startDate,
//       dueDate: t.dueDate,
//       status: t.status,

//       // 👇 Add all payment entries properly
//       payments:
//         t.payments && t.payments.length > 0
//           ? t.payments.map((p) => `${p.date} - ₹${p.amount}`).join("; ")
//           : "-",
//     }));

//     // Create sheet
//     const sheet = XLSX.utils.json_to_sheet(transactionRows);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, sheet, "Transactions");

//     const excelFileName = `lenden_transactions_${new Date()
//       .toISOString()
//       .split("T")[0]}.xlsx`;

//     XLSX.writeFile(workbook, excelFileName);

//     // ================================
//     // 🔴 2) CREATE PDF (.pdf)
//     // ================================

//     const pdf = new jsPDF();
//     pdf.setFontSize(16);
//     pdf.text("Lenden Transaction Backup", 14, 20);

//     let y = 35;
//     pdf.setFontSize(12);

//     transactions.forEach((t, index) => {
//       pdf.text(
//         `${index + 1}) ${t.borrowerName} — Amount: ₹${t.amount} — Status: ${t.status}`,
//         14,
//         y
//       );
//       y += 7;

//       pdf.text(`Interest: ${t.interestRate}% | Type: ${t.interestType}`, 14, y);
//       y += 7;

//       pdf.text(`Start Date: ${t.startDate} | Due Date: ${t.dueDate}`, 14, y);
//       y += 7;

//       // 🔥 Add PAYMENTS inside PDF
//       if (t.payments?.length > 0) {
//         pdf.text("Payments:", 14, y);
//         y += 6;

//         t.payments.forEach((p, i) => {
//           pdf.text(
//             `• ${i + 1}) ₹${p.amount} on ${p.date}`,
//             18,
//             y
//           );
//           y += 6;

//           if (y > 270) {
//             pdf.addPage();
//             y = 20;
//           }
//         });
//       } else {
//         pdf.text("Payments: None", 14, y);
//         y += 7;
//       }

//       y += 5;

//       if (y > 270) {
//         pdf.addPage();
//         y = 20;
//       }
//     });

//     const pdfFileName = `lenden_transactions_${new Date()
//       .toISOString()
//       .split("T")[0]}.pdf`;

//     pdf.save(pdfFileName);
//   };


//   const onSubmit = async (data) => {
//     setIsSaving(true);
//     setSaveSuccess(false);
//     try {
//       const updateData = {
//         ...data,
//         default_interest_rate: data.default_interest_rate ? Number(data.default_interest_rate) : null,
//         reminder_interval: Number(data.reminder_interval),
//       };
//       await updateProfile(updateData);
//       setSaveSuccess(true);
//       setTimeout(() => setSaveSuccess(false), 2000);
//     } catch (error) {
//       console.error('Failed to save settings', error);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   if (profileLoading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center pb-32">
//         <div className="text-center space-y-4">
//           <div className="relative w-16 h-16 mx-auto">
//             <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg animate-pulse"></div>
//             <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600"></div>
//           </div>
//           <p className="text-gray-700 font-semibold text-lg">Loading settings...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 md:p-1 ">
//         <div className="max-w-4xl mx-auto">

//           {/* Header */}
//           <div className="mb-8">
//             <div className="flex items-center gap-3 mb-2">
//               <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white">
//                 <SettingsIcon size={24} />
//               </div>
//               <h1 className="text-4xl font-bold text-gray-800">Settings</h1>
//             </div>
//             <p className="text-gray-600">Manage your account and preferences</p>
//           </div>

//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

//             {/* Profile Section */}
//             <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn">
//               <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4 flex items-center gap-3">
//                 <div className="p-2 bg-emerald-500 text-white rounded-lg">
//                   <UserCircle size={20} />
//                 </div>
//                 <h3 className="text-lg font-bold text-gray-800">Profile Information</h3>
//               </div>

//               <div className="p-6 space-y-4">
//                 <div>
//                   <label htmlFor="full_name" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                     <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                       <UserCircle size={18} />
//                     </span>
//                     Business/Full Name
//                   </label>
//                   <input
//                     id="full_name"
//                     type="text"
//                     {...register('full_name')}
//                     placeholder="Your Name or Business"
//                     className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="phone_number" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                     <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                       <Phone size={18} />
//                     </span>
//                     Contact Phone
//                   </label>
//                   <input
//                     id="phone_number"
//                     type="tel"
//                     {...register('phone_number')}
//                     placeholder="Your contact number"
//                     className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* App Preferences Section */}
//             <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn animation-delay-100">
//               <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4 flex items-center gap-3">
//                 <div className="p-2 bg-teal-500 text-white rounded-lg">
//                   <Bell size={20} />
//                 </div>
//                 <h3 className="text-lg font-bold text-gray-800">App Preferences</h3>
//               </div>

//               <div className="p-4 space-y-5">
//                 {/* <div>
//                 <label htmlFor="default_interest_rate" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                   <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                     <Percent size={18} />
//                   </span>
//                   Default Interest Rate (%)
//                 </label>
//                 <input
//                   id="default_interest_rate"
//                   type="number"
//                   step="0.01"
//                   {...register('default_interest_rate')}
//                   placeholder="e.g., 2"
//                   className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400"
//                 />
//               </div> */}

//                 <div>
//                   <label htmlFor="reminder_interval" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                     <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                       <Bell size={18} />
//                     </span>
//                     Reminder Interval
//                   </label>
//                   <select
//                     id="reminder_interval"
//                     {...register('reminder_interval')}
//                     className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 font-medium"
//                   >
//                     <option value={3}>3 days before due date</option>
//                     <option value={1}>1 day before due date</option>
//                     <option value={7}>7 days before due date</option>
//                   </select>
//                 </div>

//                 <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border-2 border-emerald-200 hover:border-emerald-300 transition-all">
//                   <div className="flex items-center justify-between">
//                     <div className="flex-1">
//                       <p className="text-sm font-semibold text-gray-800">Enable Default Reminders</p>
//                       <p className="text-xs text-gray-600 mt-1">Auto-enable WhatsApp reminders for new loans.</p>
//                     </div>
//                     <Controller
//                       name="enable_default_reminders"
//                       control={control}
//                       defaultValue={false}
//                       render={({ field }) => (
//                         <ToggleSwitch checked={field.value} onChange={field.onChange} />
//                       )}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Data Management Section */}
//             <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn animation-delay-200">
//               <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4 flex items-center gap-3">
//                 <div className="p-2 bg-emerald-600 text-white rounded-lg">
//                   <Database size={20} />
//                 </div>
//                 <h3 className="text-lg font-bold text-gray-800">Data Management</h3>
//               </div>

//               <div className="p-6">
//                 <div className="bg-blue-50 border-l-4 border-green-700 rounded-xl p-4 flex items-start gap-4 hover:shadow-md transition-all">
//                   <div className="p-3 bg-blue-100 rounded-lg text-black-600 flex-shrink-0">
//                     <Shield size={20} />
//                   </div>
//                   <div className="flex-1">
//                     <h4 className="font-semibold text-black-900 mb-1">Backup Your Data</h4>
//                     <p className="text-sm text-black-700 mb-3">Download all your loans and profile data as a secure CSV file.</p>
//                     <button
//                       type="button"
//                       onClick={handleBackup}
//                       className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-lg shadow-md transition-all duration-200 flex items-center gap-2 hover:scale-105"
//                     >
//                       <Download size={18} />
//                       Download Backup
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="space-y-3 pt-4 animate-slideIn animation-delay-300">
//               <button
//                 type="submit"
//                 disabled={isSaving || !isDirty}
//                 className="w-full py-3.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:from-emerald-700 hover:to-teal-700 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg disabled:from-emerald-600 disabled:to-teal-600 flex items-center justify-center gap-2.5 group relative overflow-hidden"
//               >
//                 <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>

//                 <div className="relative flex items-center gap-2.5">
//                   {isSaving ? (
//                     <>
//                       <Loader className="animate-spin" size={20} />
//                       <span>Saving Changes...</span>
//                     </>
//                   ) : saveSuccess ? (
//                     <>
//                       <CheckCircle size={20} className="animate-pulse" />
//                       <span>Saved Successfully!</span>
//                     </>
//                   ) : (
//                     <>
//                       <Save size={20} className="group-hover:rotate-12 transition-transform duration-300" />
//                       <span>Save Changes</span>
//                     </>
//                   )}
//                 </div>
//               </button>
//               <button
//                 type="button"
//                 onClick={handleSignOut}
//                 disabled={isSigningOut}
//                 className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
//               >
//                 {isSigningOut ? (
//                   <>
//                     <Loader className="animate-spin" size={20} />
//                     <span>Signing Out...</span>
//                   </>
//                 ) : (
//                   <>
//                     <LogOut size={20} />
//                     <span>Sign Out</span>
//                   </>
//                 )}
//               </button>

//             </div>
//           </form>
//         </div>

//         <style jsx>{`
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//             }
//             to {
//               opacity: 1;
//               transform: translateY(0);
//               }
//               }

//               .animate-slideIn {
//                 animation: slideIn 0.5s ease-out;
//                 }

//                 .animation-delay-100 {
//                   animation-delay: 0.1s;
//                   }

//                   .animation-delay-200 {
//                     animation-delay: 0.2s;
//                     }

//                     .animation-delay-300 {
//                       animation-delay: 0.3s;
//                       }
//                       `}</style>
//       </div>
//       <p className=' mt-2 -mb-3 text-xs text-emerald-800 text-center'>Made with ❤ By UDM Techno</p>
//     </div>
//   );
// };

// export default Settings;



import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  UserCircle,
  Phone,
  Percent,
  Bell,
  Download,
  LogOut,
  Loader,
  Save,
  CheckCircle,
  Settings as SettingsIcon,
  Database,
  Shield
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useProfile } from '../hooks/useProfile';
import { useTransactions } from '../hooks/useTransactions';
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import { useTranslation } from "react-i18next";

const ToggleSwitch = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`${checked ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gray-200'
      } relative inline-flex items-center h-7 rounded-full w-14 transition-all duration-300`}
    role="switch"
    aria-checked={checked}
  >
    <span
      className={`${checked ? 'translate-x-7' : 'translate-x-1'
        } inline-block w-5 h-5 transform bg-white rounded-full transition-all duration-300`}
    />
  </button>
);

const Settings = () => {
  const { t } = useTranslation();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const { profile, updateProfile, loading: profileLoading } = useProfile();
  const { transactions } = useTransactions();

  const { register, handleSubmit, reset, control, formState: { isDirty } } = useForm();

  useEffect(() => {
    if (profile) {
      reset(profile);
    }
  }, [profile, reset]);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await supabase.auth.signOut();
    setIsSigningOut(false);
  };

  // Backup Function
  const handleBackup = () => {
    const rows = transactions.map((t) => ({
      borrowerName: t.borrowerName,
      amount: t.amount,
      interestRate: t.interestRate,
      interestType: t.interestType,
      interestPeriod: t.interestPeriod,
      startDate: t.startDate,
      dueDate: t.dueDate,
      status: t.status,
      payments:
        t.payments && t.payments.length > 0
          ? t.payments.map((p) => `${p.date} - ₹${p.amount}`).join("; ")
          : "-",
    }));

    const sheet = XLSX.utils.json_to_sheet(rows);
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Transactions");

    XLSX.writeFile(book, `lenden_backup_${new Date().toISOString().split("T")[0]}.xlsx`);

    const pdf = new jsPDF();
    pdf.text("Lenden Transaction Backup", 14, 20);
    let y = 35;

    transactions.forEach((t, i) => {
      pdf.text(`${i + 1}) ${t.borrowerName} - ₹${t.amount} - ${t.status}`, 14, y);
      y += 7;

      if (t.payments?.length > 0) {
        pdf.text("Payments:", 14, y);
        y += 6;

        t.payments.forEach((p, idx) => {
          pdf.text(`• ${idx + 1}) ₹${p.amount} on ${p.date}`, 18, y);
          y += 6;

          if (y > 270) {
            pdf.addPage();
            y = 20;
          }
        });
      } else {
        pdf.text("Payments: None", 14, y);
        y += 6;
      }
      y += 5;
    });

    pdf.save(`lenden_backup_${new Date().toISOString().split("T")[0]}.pdf`);
  };

  const onSubmit = async (data) => {
    setIsSaving(true);
    setSaveSuccess(false);

    try {
      const updateData = {
        ...data,
        reminder_interval: Number(data.reminder_interval),
      };

      await updateProfile(updateData);
      setSaveSuccess(true);

      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t("settings.messages.loading")}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-1 bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 pb-2">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white">
              <SettingsIcon size={24} />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">
              {t("settings.title")}
            </h1>
          </div>
          <p className="text-gray-600">{t("settings.subtitle")}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          {/* Profile */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
            <div className="bg-emerald-50 px-6 py-4 flex items-center gap-3 border-b">
              <div className="p-2 bg-emerald-500 text-white rounded-lg">
                <UserCircle size={20} />
              </div>
              <h3 className="text-lg font-bold">
                {t("settings.sections.profile")}
              </h3>
            </div>

            <div className="p-6 space-y-4">

              <div>
                <label className="text-sm font-semibold flex items-center gap-2">
                  <UserCircle size={18} />
                  {t("settings.labels.fullName")}
                </label>
                <input
                  {...register("full_name")}
                  placeholder={t("settings.labels.fullNamePlaceholder")}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Phone size={18} />
                  {t("settings.labels.phone")}
                </label>
                <input
                  {...register("phone_number")}
                  placeholder={t("settings.labels.phonePlaceholder")}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>

            </div>
          </div>

          {/* App Preferences */}
          <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
            <div className="bg-emerald-50 px-6 py-4 flex items-center gap-3 border-b">
              <Bell size={20} />
              <h3 className="text-lg font-bold">{t("settings.sections.preferences")}</h3>
            </div>

            <div className="p-6 space-y-5">

              <div>
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Bell size={18} />
                  {t("settings.labels.reminderInterval")}
                </label>

                <select
                  {...register("reminder_interval")}
                  className="w-full px-4 py-3 border rounded-xl"
                >
                  <option value={3}>{t("settings.labels.reminder3")}</option>
                  <option value={1}>{t("settings.labels.reminder1")}</option>
                  <option value={7}>{t("settings.labels.reminder7")}</option>
                </select>
              </div>

              <div className="bg-emerald-50 p-4 rounded-xl border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">
                      {t("settings.labels.enableDefaultReminders")}
                    </p>
                    <p className="text-xs text-gray-600">
                      {t("settings.labels.enableDefaultRemindersNote")}
                    </p>
                  </div>

                  <Controller
                    name="enable_default_reminders"
                    control={control}
                    defaultValue={false}
                    render={({ field }) => (
                      <ToggleSwitch checked={field.value} onChange={field.onChange} />
                    )}
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Data Management */}
          <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
            <div className="bg-emerald-50 px-6 py-4 flex items-center gap-3 border-b">
              <Database size={20} />
              <h3 className="text-lg font-bold">{t("settings.sections.data")}</h3>
            </div>

            <div className="p-6">
              <div className="bg-blue-50 p-4 rounded-xl border flex gap-4">
                <div className="p-3 mb-32 bg-blue-100 rounded-lg">
                  <Shield size={20} />
                </div>

                <div className="flex-1">
                  <h4 className="font-bold">
                    {t("settings.labels.backupTitle")}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    {t("settings.labels.backupNote")}
                  </p>

                  <button
                    type="button"
                    onClick={handleBackup}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg flex gap-2"
                  >
                    <Download size={18} />
                    {t("settings.buttons.downloadBackup")}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Save & Logout */}
          <button
            type="submit"
            disabled={isSaving || !isDirty}
            className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl flex justify-center gap-2"
          >
            {isSaving ? (
              <>
                <Loader className="animate-spin" size={20} />
                {t("settings.buttons.saving")}
              </>
            ) : saveSuccess ? (
              <>
                <CheckCircle size={20} />
                {t("settings.buttons.saved")}
              </>
            ) : (
              <>
                <Save size={20} />
                {t("settings.buttons.saveChanges")}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl flex justify-center gap-2"
          >
            {isSigningOut ? (
              <>
                <Loader className="animate-spin" size={20} />
                {t("settings.buttons.signingOut")}
              </>
            ) : (
              <>
                <LogOut size={20} />
                {t("settings.buttons.signOut")}
              </>
            )}
          </button>

        </form>
      </div>
      <p className=' mt-2 -mb-3 text-xs text-emerald-800 text-center'>Made with ❤ By UDM Techno</p>
    </div>
  );
};

export default Settings;
