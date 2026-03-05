// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import { LayoutDashboard, List, Plus, BarChart2, Settings as SettingsIcon } from 'lucide-react';
// import { useTranslation } from "react-i18next";

// const NavItem = ({ to, icon, label }) => {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `flex flex-col items-center justify-center flex-1 py-2 px-1 transition-all duration-300 relative group ${
//           isActive ? 'text-[#059669]' : 'text-gray-500 hover:text-[#14b8a6]'
//         }`
//       }
//     >
//       {({ isActive }) => (
//         <>
//           {/* Active Indicator - Top Bar */}
//           <div
//             className={`absolute top-0 left-1/2 -translate-x-1/2 h-1 rounded-b-full transition-all duration-300 ${
//               isActive ? 'w-12 bg-[#059669]' : 'w-0 bg-transparent'
//             }`}
//           />

//           {/* Icon Container with Background */}
//           <div
//             className={`relative transition-all duration-300 ${
//               isActive ? 'scale-110' : 'scale-100 group-hover:scale-105'
//             }`}
//           >
//             <div
//               className={`p-2 rounded-xl transition-all duration-300 ${
//                 isActive 
//                   ? 'bg-emerald-50' 
//                   : 'bg-transparent group-hover:bg-gray-100'
//               }`}
//             >
//               {React.cloneElement(icon, {
//                 size: 22,
//                 strokeWidth: isActive ? 2.5 : 2,
//               })}
//             </div>
//           </div>

//           {/* Label */}
//           <span
//             className={`text-xs mt-1 font-medium transition-all duration-300 ${
//               isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
//             }`}
//           >
//             {label}
//           </span>
//         </>
//       )}
//     </NavLink>
//   );
// };

// const BottomNav = () => {
//   const { t } = useTranslation();

//   return (
//     <footer className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-emerald-200 shadow-[0_-4px_20px_rgba(5,150,105,0.08)] z-50 safe-area-bottom">

//       <nav className="max-w-4xl mx-auto flex justify-around items-center px-2 h-16 relative">

//         {/* Dashboard */}
//         <NavItem 
//           to="/" 
//           icon={<LayoutDashboard />} 
//           label="Home" 
//         />

//         {/* Transactions/Loans */}
//         <NavItem 
//           to="/transactions" 
//           icon={<List />} 
//           label="Loans" 
//         />

//         {/* Floating Action Button - Add New */}
//         <NavLink
//           to="/add"
//           aria-label="Add new loan"
//           className="relative -mt-10 group"
//         >
//           {/* Shadow/Glow Effect */}
//           <div className="absolute inset-0 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300 scale-90" />

//           {/* Main Button */}
//           <div className="relative bg-gradient-to-br from-[#059669] to-[#14b8a6] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 group-active:scale-95">
//             <Plus size={28} strokeWidth={2.5} />
//           </div>

//           {/* Label Below FAB */}
//           <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs font-medium text-gray-600 whitespace-nowrap">
//             Add Loan
//           </span>
//         </NavLink>

//         {/* Reports */}
//         <NavItem 
//           to="/reports" 
//           icon={<BarChart2 />} 
//           label="Reports" 
//         />

//         {/* Settings */}
//         <NavItem 
//           to="/settings" 
//           icon={<SettingsIcon />} 
//           label="Settings" 
//         />
//       </nav>

//       {/* Safe Area Bottom Padding for iOS */}
//       <div className="h-safe-area-inset-bottom bg-white/95" />
//     </footer>
//   );
// };

// export default BottomNav;





import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, List, Plus, BarChart2, Settings as SettingsIcon } from 'lucide-react';
import { useTranslation } from "react-i18next";   // ✅ ADDED

const NavItem = ({ to, icon, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center flex-1 py-2 px-1 transition-all duration-300 relative group ${isActive ? 'text-[#059669]' : 'text-gray-500 hover:text-[#14b8a6]'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {/* Active Indicator */}
          <div
            className={`absolute top-0 left-1/2 -translate-x-1/2 h-1 rounded-b-full transition-all duration-300 ${isActive ? 'w-12 bg-[#059669]' : 'w-0 bg-transparent'
              }`}
          />

          {/* Icon */}
          <div
            className={`relative transition-all duration-300 ${isActive ? 'scale-110' : 'scale-100 group-hover:scale-105'
              }`}
          >
            <div
              className={`p-2 rounded-xl transition-all duration-300 ${isActive
                ? 'bg-emerald-50'
                : 'bg-transparent group-hover:bg-gray-100'
                }`}
            >
              {React.cloneElement(icon, {
                size: 22,
                strokeWidth: isActive ? 2.5 : 2,
              })}
            </div>
          </div>

          {/* Label */}
          <span
            className={`text-xs mt-1 font-medium transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
              }`}
          >
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
};

const BottomNav = () => {
  const { t } = useTranslation();   // ✅ ADDED

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-emerald-200 shadow-[0_-4px_20px_rgba(5,150,105,0.08)] z-50 safe-area-bottom pb-1">
      <nav className="max-w-4xl mx-auto flex justify-around items-center px-2 h-16 relative">

        {/* Home */}
        <NavItem
          to="/"
          icon={<LayoutDashboard />}
          label={t("bottomNav.home")}   // ✅ TRANSLATED
        />

        {/* Loans */}
        <NavItem
          to="/transactions"
          icon={<List />}
          label={t("bottomNav.loans")}  // ✅ TRANSLATED
        />

        {/* Add Loan */}
        <NavLink
          to="/add"
          aria-label="Add loan"
          className="relative -mt-10 group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300 scale-90" />

          <div className="relative bg-gradient-to-br from-[#059669] to-[#14b8a6] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 group-active:scale-95">
            <Plus size={28} strokeWidth={2.5} />
          </div>

          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs font-medium text-gray-600 whitespace-nowrap">
            {t("bottomNav.addLoan")}   {/* ✅ TRANSLATED */}
          </span>
        </NavLink>

        {/* Reports */}
        <NavItem
          to="/reports"
          icon={<BarChart2 />}
          label={t("bottomNav.reports")}  // ✅ TRANSLATED
        />

        {/* Settings */}
        <NavItem
          to="/settings"
          icon={<SettingsIcon />}
          label={t("bottomNav.settings")} // ✅ TRANSLATED
        />

      </nav>

      <div className="h-safe-area-inset-bottom bg-white/95" />
    </footer>
  );
};

export default BottomNav;
