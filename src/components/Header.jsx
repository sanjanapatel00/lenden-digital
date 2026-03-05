// import React, { useState, useEffect } from 'react';
// import { BookText, Menu, X, Bell, Settings, LogOut, User, TrendingUp, DollarSign, Loader } from 'lucide-react';
// import { useTransactions } from '../hooks/useTransactions';
// import { useProfile } from '../hooks/useProfile';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { supabase } from '../lib/supabase';

// const Header = () => {
//   const { user } = useTransactions();
//   const { profile } = useProfile();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [isSigningOut, setIsSigningOut] = useState(false);
//   const handleSignOut = async () => {
//     setIsSigningOut(true);
//     await supabase.auth.signOut();
//     setIsSigningOut(false);
//   };


//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const userInitial = profile && profile.full_name
//     ? profile.full_name.charAt(0).toUpperCase()
//     : user && user.email
//       ? user.email.charAt(0).toUpperCase()
//       : 'U';

//   const userName = profile?.full_name || user?.email || 'User';
//   const userEmail = user?.email || '';

//   const handleLogout = async () => {
//     await supabase.auth.signOut();
//     navigate('/login');
//   };

//   const isActive = (path) => location.pathname === path;

//   return (
//     <>
//       <header
//         className={`bg-white border-b sticky top-0 z-50 transition-all duration-300 ${scrolled
//           ? 'border-emerald-200 shadow-lg backdrop-blur-md bg-white/95'
//           : 'border-gray-200 shadow-sm'
//           }`}
//       >
//         <div className="max-w-7xl mx-auto p-2 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 gap-2">

//             {/* Animated Logo Section */}
//             <Link to="/" className="flex items-center space-x-3 group ">
//               {/* Crazy Animated Logo */}
//               <div className="relative">
//                 {/* Rotating Border Ring */}
//                 <div className="absolute inset-0   "></div>

//                 {/* Logo Container */}
//                 <div className="relative bg-gradient-to-br from-[#059669] to-[#14b8a6] p-2.5 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 ">
//                   {/* Animated Icon with Pulse */}
//                   <div className="relative">
//                     <BookText className="w-6 h-6 text-white animate-pulse-custom" />
//                     {/* Money Symbol Overlay */}

//                   </div>
//                 </div>

//                 {/* Floating Particles */}

//               </div>

//               {/* Logo Text with Gradient Animation */}
//               <div className="hidden sm:block">
//                 <h1 className="text-3xl ml-4 font-bold bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#059669] bg-clip-text text-transparent animate-gradient-x">
//                   LenDen
//                 </h1>
//                 <div className="flex items-center space-x-1 -mt-1">
//                   <TrendingUp className="w-4 h-4 text-emerald-600 " />
//                   <p className="text-xs font-medium bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
//                     Smart Money Manager
//                   </p>
//                 </div>
//               </div>
//             </Link>

//             {/* Mobile Logo Text - Animated */}
//             <Link to="/" className="sm:hidden">
//               <h1 className="text-4xl mr-20 font-bold bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#059669] bg-clip-text text-transparent animate-gradient-x">
//                 LenDen
//               </h1>
//             </Link>



//             {/* Right Section - Icons & Profile */}
//             <div className="flex items-center space-x-1">

//               {/* Notifications Bell - Animated */}
//               {/* <button className="hidden md:flex relative p-2.5 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200 group">
//                 <Bell size={20} className="group-hover:animate-ring" />
//                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
//                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
//               </button> */}

//               {/* Profile Dropdown - Enhanced */}
//               <div className="relative">
//                 <button
//                   onClick={() => setIsProfileOpen(!isProfileOpen)}
//                   className="flex items-center space-x-2 p-1 hover:bg-emerald-50 rounded-xl transition-all duration-200 group"
//                 >
//                   <div className="relative">
//                     {/* Animated Ring */}
//                     <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-spin-slow opacity-0 group-hover:opacity-75 blur-sm"></div>

//                     {/* Profile Avatar */}
//                     <div className="relative w-10 h-10 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full flex items-center justify-center text-white font-bold shadow-md group-hover:shadow-lg transition-all duration-200">
//                       {userInitial}
//                     </div>
//                   </div>

//                   <div className="hidden lg:block text-left">
//                     <p className="text-sm font-semibold text-gray-800 max-w-32 truncate">
//                       {userName.split(' ')[0]}
//                     </p>
//                     <p className="text-xs text-emerald-600">View Profile</p>
//                   </div>
//                 </button>

//                 {/* Enhanced Dropdown Menu */}
//                 {isProfileOpen && (
//                   <>
//                     <div
//                       className="fixed inset-0 z-40"
//                       onClick={() => setIsProfileOpen(false)}
//                     ></div>
//                     <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-emerald-100 py-2 z-50 animate-slideDown">
//                       {/* User Info Header with Gradient */}
//                       <div className="px-4 py-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-2xl border-b border-emerald-100">
//                         <div className="flex items-center space-x-3">
//                           <div className="relative">
//                             <div className="w-14 h-14 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
//                               {userInitial}
//                             </div>
//                             <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
//                           </div>
//                           <div className="flex-1 min-w-0">
//                             <p className="text-sm font-bold text-gray-900 truncate">
//                               {userName}
//                             </p>
//                             <p className="text-xs text-gray-600 truncate">
//                               {userEmail}
//                             </p>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Menu Items with Icons */}
//                       <div className="py-2">
//                         <Link
//                           to="/profile"
//                           onClick={() => setIsProfileOpen(false)}
//                           className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200 group"
//                         >
//                           <div className="p-2 bg-emerald-50 rounded-lg group-hover:bg-emerald-100 transition-colors">
//                             <User size={18} className="text-emerald-600" />
//                           </div>
//                           <span className="text-sm font-medium">My Profile</span>
//                         </Link>
//                         <Link
//                           to="/settings"
//                           onClick={() => setIsProfileOpen(false)}
//                           className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200 group"
//                         >
//                           <div className="p-2 bg-emerald-50 rounded-lg group-hover:bg-emerald-100 transition-colors">
//                             <Settings size={18} className="text-emerald-600" />
//                           </div>
//                           <span className="text-sm font-medium">Settings</span>
//                         </Link>
//                       </div>

//                       {/* Logout Button */}
//                       <div className="border-t border-gray-100 pt-2 px-2">
//                         {/* <button
//                           onClick={handleLogout}
//                           className="flex items-center space-x-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 group"
//                         >
//                           <div className="p-2 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
//                             <LogOut size={18} className="text-red-600" />
//                           </div>
//                           <span className="text-sm font-medium">Logout</span>
//                         </button> */}

//                         <button
//                           type="button"
//                           onClick={handleSignOut}
//                           disabled={isSigningOut}
//                           className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
//                         >
//                           {isSigningOut ? (
//                             <>
//                               <Loader className="animate-spin" size={20} />
//                               <span>Signing Out...</span>
//                             </>
//                           ) : (
//                             <>
//                               <LogOut size={20} />
//                               <span>Sign Out</span>
//                             </>
//                           )}
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>

//               {/* Mobile Menu Button - Animated */}
//               <button
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 className="md:hidden  -p-4 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
//               >
//                 {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Navigation Menu - Animated */}
//           {isMenuOpen && (
//             <div className="md:hidden border-t border-emerald-100 py-4  space-y-2 animate-slideDown">
//               <Link
//                 to="/"
//                 onClick={() => setIsMenuOpen(false)}
//                 className={`block px-4 py-3 rounded-xl font-medium transition-all duration-200 ${isActive('/dashboard') || isActive('/')
//                   ? 'bg-emerald-50 text-emerald-700'
//                   : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
//                   }`}
//               >
//                 📊 Dashboard
//               </Link>
//               <Link
//                 to="/transactions"
//                 onClick={() => setIsMenuOpen(false)}
//                 className={`block px-4 py-3 rounded-xl font-medium transition-all duration-200 ${isActive('/transactions')
//                   ? 'bg-emerald-50 text-emerald-700'
//                   : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
//                   }`}
//               >
//                 💰 Transactions
//               </Link>
//               <Link
//                 to="/add"
//                 onClick={() => setIsMenuOpen(false)}
//                 className="block px-4 py-3 bg-gradient-to-r from-[#059669] to-[#14b8a6] text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200"
//               >
//                 ➕ Add New Loan
//               </Link>

//               {/* Mobile Notifications */}
//               {/* <div className="border-t border-emerald-100 pt-3 mt-3">
//                 <button
//                   onClick={() => setIsMenuOpen(false)}
//                   className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-200 font-medium"
//                 >
//                   <span>🔔 Notifications</span>
//                   <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
//                 </button>
//               </div> */}
//             </div>
//           )}
//         </div>
//       </header>

//       {/* Custom Animations */}
//       <style>{`
//         @keyframes spin-slow {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }

//         @keyframes gradient-x {
//           0%, 100% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//         }

//         @keyframes bounce-money {
//           0%, 100% { transform: translateY(0) scale(1); }
//           50% { transform: translateY(-4px) scale(1.1); }
//         }

//         @keyframes pulse-custom {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.7; }
//         }

//         @keyframes bounce-slow {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-3px); }
//         }

//         @keyframes ring {
//           0%, 100% { transform: rotate(0deg); }
//           10%, 30% { transform: rotate(-10deg); }
//           20%, 40% { transform: rotate(10deg); }
//         }

//         @keyframes slideDown {
//           from {
//             opacity: 0;
//             transform: translateY(-10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-spin-slow {
//           animation: spin-slow 3s linear infinite;
//         }

//         .animate-gradient-x {
//           background-size: 200% 200%;
//           animation: gradient-x 3s ease infinite;
//         }

//         .animate-bounce-money {
//           animation: bounce-money 2s ease-in-out infinite;
//         }

//         .animate-pulse-custom {
//           animation: pulse-custom 2s ease-in-out infinite;
//         }

//         .animate-bounce-slow {
//           animation: bounce-slow 2s ease-in-out infinite;
//         }

//         .animate-ring {
//           animation: ring 1s ease-in-out;
//         }

//         .animate-slideDown {
//           animation: slideDown 0.3s ease-out;
//         }

//         .animation-delay-500 {
//           animation-delay: 0.5s;
//         }
//       `}</style>
//     </>
//   );
// };

// export default Header;




// import React, { useState, useEffect } from 'react';
// import { BookText, Menu, X, Bell, Settings, LogOut, User, TrendingUp, DollarSign, Loader } from 'lucide-react';
// import { useTransactions } from '../hooks/useTransactions';
// import { useProfile } from '../hooks/useProfile';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { supabase } from '../lib/supabase';
// import { useTranslation } from "react-i18next";   // ✅ ADDED


// const Header = () => {
//   const { t, i18n } = useTranslation();

//   const { user } = useTransactions();
//   const { profile } = useProfile();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [isSigningOut, setIsSigningOut] = useState(false);

//   const handleSignOut = async () => {
//     setIsSigningOut(true);
//     await supabase.auth.signOut();
//     setIsSigningOut(false);
//   };

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const userInitial = profile?.full_name
//     ? profile.full_name.charAt(0).toUpperCase()
//     : user?.email
//       ? user.email.charAt(0).toUpperCase()
//       : 'U';

//   const userName = profile?.full_name || user?.email || 'User';
//   const userEmail = user?.email || '';
//   const handleLogout = async () => {
//     await supabase.auth.signOut();
//     navigate('/login');
//   };

//   const isActive = (path) => location.pathname === path;

//   return (
//     <>
//       <header
//         className={`bg-white border-b sticky top-0 z-50 transition-all duration-300 ${scrolled
//           ? 'border-emerald-200 shadow-lg backdrop-blur-md bg-white/95'
//           : 'border-gray-200 shadow-sm'
//           }`}
//       >
//         <div className="max-w-7xl mx-auto p-2 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 gap-2">

//             {/* Logo */}
//             <Link to="/" className="flex items-center space-x-2 group ">
//               <div className="relative">
//                 <div className="relative bg-gradient-to-br from-[#059669] to-[#14b8a6] p-2.5 rounded-xl shadow-lg group-hover:scale-110 transition-all">
//                   <BookText className="w-6 h-6 text-white animate-pulse-custom" />
//                 </div>
//               </div>

//               <div className="hidden sm:block">
//                 <h1 className="text-3xl ml-4 font-bold bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#059669] bg-clip-text text-transparent animate-gradient-x">
//                   LenDen
//                 </h1>
//                 <div className="flex items-center space-x-1 -mt-1">
//                   <TrendingUp className="w-4 h-4 text-emerald-600 " />
//                   <p className="text-xs font-medium bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
//                     {t("header.tagline")}
//                   </p>
//                 </div>
//               </div>
//             </Link>


//             {/* Mobile Logo (visible only on small screens) */}
//             <Link to="/" className="sm:hidden">
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#059669] 
//   bg-clip-text text-transparent animate-gradient-x mr-14">
//                 LenDen
//               </h1>
//             </Link>


//             {/* Right Section */}
//             <div className="flex items-center space-x-1">


//               {/* Language Switcher */}
//               <div >
//                 <select
//                   className=" py-1 border border-emerald-200 rounded-lg text-lg cursor-pointer hover:bg-emerald-50 transition "
//                   onChange={(e) => i18n.changeLanguage(e.target.value)}
//                   defaultValue={i18n.language}
//                 >
//                   <option value="en">English</option>
//                   <option value="hi">Hindi</option>
//                 </select>
//               </div>


//               {/* Profile */}
//               <div className="relative">
//                 <button
//                   onClick={() => setIsProfileOpen(!isProfileOpen)}
//                   className="flex items-center space-x-2 p-1 hover:bg-emerald-50 rounded-xl transition"
//                 >
//                   <div className="relative">
//                     <div className="relative w-10 h-10 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full flex items-center justify-center text-white font-bold">
//                       {userInitial}
//                     </div>
//                   </div>

//                   <div className="hidden lg:block text-left">
//                     <p className="text-sm font-semibold text-gray-800 max-w-32 truncate">
//                       {userName.split(' ')[0]}
//                     </p>
//                     <p className="text-xs text-emerald-600">{t("header.viewProfile")}</p>
//                   </div>
//                 </button>

//                 {/* Dropdown */}
//                 {isProfileOpen && (
//                   <>
//                     <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
//                     <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl py-2 z-50">

//                       <div className="px-4 py-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-2xl">
//                         <div className="flex items-center space-x-3">
//                           <div className="w-14 h-14 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full flex items-center justify-center text-white font-bold text-xl">
//                             {userInitial}
//                           </div>
//                           <div className="flex-1 min-w-0">
//                             <p className="text-sm font-bold truncate">
//                               {userName}
//                             </p>
//                             <p className="text-xs text-gray-600 truncate">
//                               {userEmail}
//                             </p>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="py-2">
//                         <Link to="/profile" className="flex items-center space-x-3 px-4 py-3 hover:bg-emerald-50">
//                           <User size={18} className="text-emerald-600" />
//                           <span>{t("header.myProfile")}</span>
//                         </Link>

//                         <Link to="/settings" className="flex items-center space-x-3 px-4 py-3 hover:bg-emerald-50">
//                           <Settings size={18} className="text-emerald-600" />
//                           <span>{t("header.settings")}</span>
//                         </Link>
//                       </div>

//                       <div className="border-t pt-2 px-2">
//                         <button
//                           type="button"
//                           onClick={handleSignOut}
//                           disabled={isSigningOut}
//                           className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl flex items-center justify-center gap-2"
//                         >
//                           {isSigningOut ? (
//                             <>
//                               <Loader className="animate-spin" size={20} />
//                               <span>{t("header.signingOut")}</span>
//                             </>
//                           ) : (
//                             <>
//                               <LogOut size={20} />
//                               <span>{t("header.logout")}</span>
//                             </>
//                           )}
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>

//               {/* Mobile Menu */}
//               <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
//                 {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Menu Dropdown */}
//           {isMenuOpen && (
//             <div className="md:hidden border-t py-4 space-y-2">
//               <Link to="/" className="block px-4 py-3">
//                 📊 {t("header.dashboard")}
//               </Link>

//               <Link to="/transactions" className="block px-4 py-3">
//                 💰 {t("header.transactions")}
//               </Link>

//               <Link to="/add" className="block px-4 py-3 bg-gradient-to-r from-[#059669] to-[#14b8a6] text-white rounded-xl">
//                 ➕ {t("header.addNewLoan")}
//               </Link>
//             </div>
//           )}
//         </div>
//       </header>
//     </>
//   );
// };

// export default Header;
import React, { useState, useEffect } from 'react';
import { BookText, Menu, X, Bell, Settings, LogOut, User, TrendingUp, DollarSign, Loader } from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { useProfile } from '../hooks/useProfile';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t, i18n } = useTranslation();

  const { user } = useTransactions();
  const { profile } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await supabase.auth.signOut();
    setIsSigningOut(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const userInitial = profile?.full_name
    ? profile.full_name.charAt(0).toUpperCase()
    : user?.email
      ? user.email.charAt(0).toUpperCase()
      : 'U';

  const userName = profile?.full_name || user?.email || 'User';
  const userEmail = user?.email || '';

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header
        className={`bg-white border-b sticky top-0 z-50 transition-all duration-300 ${scrolled
            ? 'border-emerald-200 shadow-lg backdrop-blur-md bg-white/95'
            : 'border-gray-200 shadow-sm'
          }`}
      >
        {/* Adjusted max-width and responsive padding */}
        <div className="w-full max-w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Adjusted height for better mobile spacing */}
          <div className="flex items-center justify-between h-14 sm:h-16 gap-1 sm:gap-2">

            {/* Logo - Adjusted spacing */}
            <Link to="/" className="flex items-center space-x-1.5 sm:space-x-2 group flex-shrink-0">
              <div className="relative">
                <div className="relative bg-gradient-to-br from-[#059669] to-[#14b8a6] p-2 sm:p-2.5 rounded-xl shadow-lg group-hover:scale-110 transition-all">
                  {/* Responsive icon size */}
                  <BookText className="w-5 h-5 sm:w-6 sm:h-6 text-white animate-pulse-custom" />
                </div>
              </div>

              {/* Desktop logo text */}
              <div className="hidden sm:block">
                <h1 className="text-2xl sm:text-3xl ml-2 sm:ml-4 font-bold bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#059669] bg-clip-text text-transparent animate-gradient-x">
                  LenDen
                </h1>
                <div className="flex items-center space-x-1 -mt-1">
                  <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
                  <p className="text-[10px] sm:text-xs font-medium bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    {t("header.tagline")}
                  </p>
                </div>
              </div>
            </Link>

            {/* Mobile Logo - Adjusted sizing and removed excessive margin */}
            <Link to="/" className="sm:hidden flex-shrink-0">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#059669] bg-clip-text text-transparent animate-gradient-x mr-16">
                LenDen
              </h1>
            </Link>

            {/* Right Section - Adjusted spacing */}
            <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">

              {/* Language Switcher - Responsive sizing */}
              <div>
                <select
                  className="px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm lg:text-base border border-emerald-200 rounded-lg cursor-pointer hover:bg-emerald-50 transition focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  onChange={(e) => i18n.changeLanguage(e.target.value)}
                  value={i18n.language}
                >
                  <option value="en">EN</option>
                  <option value="hi">HI</option>
                </select>
              </div>

              {/* Profile - Adjusted sizing */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-1 sm:space-x-2 p-1 hover:bg-emerald-50 rounded-xl transition"
                >
                  <div className="relative">
                    {/* Responsive avatar size */}
                    <div className="relative w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base">
                      {userInitial}
                    </div>
                  </div>

                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-semibold text-gray-800 max-w-32 truncate">
                      {userName.split(' ')[0]}
                    </p>
                    <p className="text-xs text-emerald-600">{t("header.viewProfile")}</p>
                  </div>
                </button>

                {/* Dropdown - Adjusted width for mobile */}
                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                    <div className="absolute right-0 mt-2 sm:mt-3 w-64 sm:w-72 bg-white rounded-2xl shadow-2xl py-2 z-50 max-w-[calc(100vw-2rem)]">

                      <div className="px-3 sm:px-4 py-3 sm:py-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-2xl">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          {/* Responsive avatar */}
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#059669] to-[#14b8a6] rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-xl">
                            {userInitial}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-bold truncate">
                              {userName}
                            </p>
                            <p className="text-[10px] sm:text-xs text-gray-600 truncate">
                              {userEmail}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="py-2">
                        <Link to="/profile" className="flex items-center space-x-2 sm:space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-emerald-50 transition-colors">
                          <User size={16} className="sm:w-[18px] sm:h-[18px] text-emerald-600" />
                          <span className="text-xs sm:text-sm">{t("header.myProfile")}</span>
                        </Link>

                        <Link to="/settings" className="flex items-center space-x-2 sm:space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-emerald-50 transition-colors">
                          <Settings size={16} className="sm:w-[18px] sm:h-[18px] text-emerald-600" />
                          <span className="text-xs sm:text-sm">{t("header.settings")}</span>
                        </Link>
                      </div>

                      <div className="border-t pt-2 px-2">
                        <button
                          type="button"
                          onClick={handleSignOut}
                          disabled={isSigningOut}
                          className="w-full py-3 sm:py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl flex items-center justify-center gap-2"
                        >
                          {isSigningOut ? (
                            <>
                              <Loader className="animate-spin" size={18} />
                              <span className="text-xs sm:text-sm">{t("header.signingOut")}</span>
                            </>
                          ) : (
                            <>
                              <LogOut size={18} />
                              <span className="text-xs sm:text-sm">{t("header.logout")}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Mobile Menu Button - Adjusted sizing */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-1.5 sm:p-1 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
              >
                {isMenuOpen ? <X size={22} className="sm:w-6 sm:h-6" /> : <Menu size={22} className="sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown - Adjusted spacing */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-emerald-100 py-1 sm:py-3 space-y-1 sm:space-y-2">
              <Link
                to="/"
                className={`block px-3 sm:px-4 py-1 sm:py-3 rounded-lg font-medium transition-all ${isActive('/') || isActive('/dashboard')
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-700 hover:bg-emerald-50'
                  }`}
              >
                <span className="text-sm sm:text-base">📊 {t("header.dashboard")}</span>
              </Link>

              <Link
                to="/transactions"
                className={`block px-3 sm:px-4 py-2 sm:py-3 rounded-lg font-medium transition-all ${isActive('/transactions')
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-700 hover:bg-emerald-50'
                  }`}
              >
                <span className="text-sm sm:text-base">💰 {t("header.transactions")}</span>
              </Link>

              <Link
                to="/add"
                className="block px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#059669] to-[#14b8a6] text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                <span className="text-sm sm:text-base">➕ {t("header.addNewLoan")}</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Custom Animations */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes pulse-custom {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }

        .animate-pulse-custom {
          animation: pulse-custom 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default Header;
