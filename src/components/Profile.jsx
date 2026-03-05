// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useForm } from 'react-hook-form';
// import {
//     User,
//     Mail,
//     Phone,
//     Building2,
//     MapPin,
//     Edit2,
//     Save,
//     X,
//     Camera,
//     Loader,
//     CheckCircle,
//     AlertCircle,
//     Shield,
//     Calendar,
//     TrendingUp
// } from 'lucide-react';
// import { useProfile } from '../hooks/useProfile';
// import { useTransactions } from '../hooks/useTransactions';
// import { supabase } from '../lib/supabase';

// const Profile = () => {
//     const navigate = useNavigate();
//     const { profile, updateProfile, loading: profileLoading } = useProfile();
//     const { user, transactions } = useTransactions();
//     const [isEditing, setIsEditing] = useState(false);
//     const [isSaving, setIsSaving] = useState(false);
//     const [saveSuccess, setSaveSuccess] = useState(false);
//     const [saveError, setSaveError] = useState('');
//     const [avatarPreview, setAvatarPreview] = useState(null);
//     const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

//     const { register, handleSubmit, reset, watch, formState: { errors, isDirty } } = useForm({
//         defaultValues: {
//             full_name: '',
//             phone_number: '',
//             business_name: '',
//             address: '',
//         }
//     });

//     const avatarFile = watch('avatar');

//     useEffect(() => {
//         if (profile) {
//             reset({
//                 full_name: profile.full_name || '',
//                 phone_number: profile.phone_number || '',
//                 business_name: profile.business_name || '',
//                 address: profile.address || '',
//             });
//             if (profile.avatar_url) {
//                 setAvatarPreview(profile.avatar_url);
//             }
//         }
//     }, [profile, reset]);

//     useEffect(() => {
//         if (avatarFile && avatarFile.length > 0) {
//             const file = avatarFile[0];
//             setAvatarPreview(URL.createObjectURL(file));
//         }
//     }, [avatarFile]);

//     // Calculate user stats
//     const userStats = React.useMemo(() => {
//         const totalLent = transactions.reduce((sum, t) => sum + t.amount, 0);
//         const totalReceived = transactions.reduce((sum, t) => {
//             return sum + t.payments.reduce((paySum, p) => paySum + p.amount, 0);
//         }, 0);
//         const activeLoans = transactions.filter(t => t.status === 'Pending' || t.status === 'Overdue').length;

//         return {
//             totalTransactions: transactions.length,
//             totalLent,
//             totalReceived,
//             activeLoans,
//             memberSince: user?.created_at ? new Date(user.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : 'N/A'
//         };
//     }, [transactions, user]);

//     const onSubmit = async (data) => {
//         setIsSaving(true);
//         setSaveError('');
//         setSaveSuccess(false);

//         try {
//             let avatarUrl = profile?.avatar_url;

//             // Upload avatar if new file selected
//             // Upload avatar if new file selected
// if (data.avatar && data.avatar.length > 0 && user) {
//   setIsUploadingAvatar(true);
//   const file = data.avatar[0];
//   const fileExt = file.name.split('.').pop();
//   const safeName = `${user.id}-${Date.now()}.${fileExt}`;
//   const filePath = `avatars/${safeName}`;

//   const { error: uploadError } = await supabase.storage
//     .from('user-avatars')
//     .upload(filePath, file, { upsert: true, contentType: file.type || 'image/png' });

//   if (uploadError) throw uploadError;

//   const { data: urlData } = supabase.storage
//     .from('user-avatars')
//     .getPublicUrl(filePath);

//   avatarUrl = urlData.publicUrl;
//   setIsUploadingAvatar(false);
// }


//             const updateData = {
//                 full_name: data.full_name,
//                 phone_number: data.phone_number,
//                 business_name: data.business_name,
//                 address: data.address,
//                 avatar_url: avatarUrl,
//             };

//             await updateProfile(updateData);
//             setSaveSuccess(true);
//             setIsEditing(false);

//             setTimeout(() => setSaveSuccess(false), 3000);
//         } catch (error) {
//             console.error('Failed to update profile:', error);
//             setSaveError(error.message || 'Failed to update profile. Please try again.');
//         } finally {
//             setIsSaving(false);
//             setIsUploadingAvatar(false);
//         }
//     };

//     const handleCancel = () => {
//         reset();
//         setIsEditing(false);
//         setSaveError('');
//         if (profile?.avatar_url) {
//             setAvatarPreview(profile.avatar_url);
//         }
//     };

//     if (profileLoading) {
//         return (
//             <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center pb-32">
//                 <div className="text-center space-y-4">
//                     <div className="relative w-16 h-16 mx-auto">
//                         <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg animate-pulse"></div>
//                         <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600"></div>
//                     </div>
//                     <p className="text-gray-700 font-semibold text-lg">Loading profile...</p>
//                 </div>
//             </div>
//         );
//     }

//     const userInitial = profile?.full_name ? profile.full_name.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase() || 'U';

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 p-4 md:p-6 pb-32">
//             <div className="max-w-4xl mx-auto space-y-6">

//                 {/* Header */}
//                 <div className="flex items-center justify-between mb-8">
//                     <div>
//                         <h1 className="text-3xl md:text-4xl font-bold text-gray-800">My Profile</h1>
//                         <p className="text-gray-600">Manage your account information</p>
//                     </div>
//                     {!isEditing && (
//                         <button
//                             onClick={() => setIsEditing(true)}
//                             className="flex items-center gap-2 px-2 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
//                         >
//                             <Edit2 size={22} />
//                             Edit Profile
//                         </button>
//                     )}
//                 </div>

//                 {/* Success/Error Messages */}
//                 {saveSuccess && (
//                     <div className="bg-emerald-50 border-l-4 border-emerald-500 rounded-xl p-4 flex gap-3 animate-slideIn">
//                         <CheckCircle className="text-emerald-600 flex-shrink-0" size={20} />
//                         <p className="text-emerald-800 font-medium">Profile updated successfully!</p>
//                     </div>
//                 )}

//                 {saveError && (
//                     <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-4 flex gap-3 animate-slideIn">
//                         <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
//                         <p className="text-red-800 font-medium">{saveError}</p>
//                     </div>
//                 )}

//                 {/* Profile Card */}
//                 <div className="bg-white rounded-2xl h-196 shadow-lg border border-emerald-100 overflow-hidden">
//                     {/* Cover Banner */}
//                     <div className="h-12 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 relative">
//                         <div className="absolute inset-0 opacity-20">
//                             <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
//                             <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
//                         </div>
//                     </div>

//                     <div className="px-6 pb-6">
//                         {/* Avatar Section */}
//                         <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-18 relative z-10">
//                             <div className="relative">
//                                 {avatarPreview ? (
//                                     <img
//                                         src={avatarPreview}
//                                         alt="Profile"
//                                         className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
//                                     />
//                                 ) : (
//                                     <div className="w-28 h-28 rounded-full border-4 border-white shadow-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-5xl">
//                                         {userInitial}
//                                     </div>
//                                 )}

//                                 {isEditing && (
//                                     <label className="absolute bottom-0 right-0 p-2 bg-emerald-500 rounded-full text-white cursor-pointer hover:bg-emerald-600 transition-all shadow-lg">
//                                         <Camera size={20} />
//                                         <input
//                                             type="file"
//                                             accept="image/*"
//                                             {...register('avatar')}
//                                             className="hidden"
//                                         />
//                                     </label>
//                                 )}

//                                 {isUploadingAvatar && (
//                                     <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
//                                         <Loader className="animate-spin text-white" size={24} />
//                                     </div>
//                                 )}
//                             </div>

//                             <div className="flex-1 ">
//                                 <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//                                     {profile?.full_name || 'User Name'}
//                                 </h2>
//                                 <p className="text-gray-600">{user?.email}</p>
//                                 <div className="flex items-center gap-2 mt-2">
//                                     <Shield size={16} className="text-emerald-600" />
//                                     <span className="text-sm text-gray-600">Member since {userStats.memberSince}</span>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Quick Stats */}
//                         <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-8">
//                             <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200">
//                                 <p className="text-xs text-emerald-700 font-semibold">Total Loans</p>
//                                 <p className="text-2xl font-bold text-gray-900">{userStats.totalTransactions}</p>
//                             </div>
//                             <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
//                                 <p className="text-xs text-blue-700 font-semibold">Total Lent</p>
//                                 <p className="text-2xl font-bold text-gray-900">₹{(userStats.totalLent ).toFixed(1)}</p>
//                             </div>
//                             <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-4 border border-teal-200">
//                                 <p className="text-xs text-teal-700 font-semibold">Received</p>
//                                 <p className="text-2xl font-bold text-gray-900">₹{(userStats.totalReceived ).toFixed(1)}</p>
//                             </div>
//                             <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
//                                 <p className="text-xs text-amber-700 font-semibold">Active Loans</p>
//                                 <p className="text-2xl font-bold text-gray-900">{userStats.activeLoans}</p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Profile Information Form */}
//                 <form onSubmit={handleSubmit(onSubmit)}>
//                     <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
//                         <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4 flex items-center gap-3">
//                             <div className="p-2 bg-emerald-500 text-white rounded-lg">
//                                 <User size={20} />
//                             </div>
//                             <h3 className="text-lg font-bold text-gray-800">Personal Information</h3>
//                         </div>

//                         <div className="p-6 space-y-5">
//                             {/* Full Name */}
//                             <div>
//                                 <label htmlFor="full_name" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                                     <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                                         <User size={16} />
//                                     </span>
//                                     Full Name
//                                 </label>
//                                 <input
//                                     id="full_name"
//                                     type="text"
//                                     {...register('full_name', { required: 'Full name is required' })}
//                                     disabled={!isEditing}
//                                     className={`w-full px-4 py-3 border-2 ${errors.full_name ? 'border-red-400' : 'border-emerald-200'
//                                         } rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400 disabled:bg-gray-50 disabled:text-gray-600`}
//                                     placeholder="Enter your full name"
//                                 />
//                                 {errors.full_name && (
//                                     <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
//                                         <AlertCircle size={12} />
//                                         {errors.full_name.message}
//                                     </p>
//                                 )}
//                             </div>

//                             {/* Email (Read-only) */}
//                             <div>
//                                 <label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                                     <span className="p-2 bg-gray-50 rounded-lg text-gray-600 mr-2">
//                                         <Mail size={16} />
//                                     </span>
//                                     Email Address
//                                 </label>
//                                 <input
//                                     id="email"
//                                     type="email"
//                                     value={user?.email || ''}
//                                     disabled
//                                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-600 cursor-not-allowed"
//                                 />
//                                 <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
//                             </div>

//                             {/* Phone Number */}
//                             <div>
//                                 <label htmlFor="phone_number" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                                     <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                                         <Phone size={16} />
//                                     </span>
//                                     Phone Number
//                                 </label>
//                                 <input
//                                     id="phone_number"
//                                     type="tel"
//                                     {...register('phone_number')}
//                                     disabled={!isEditing}
//                                     className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400 disabled:bg-gray-50 disabled:text-gray-600"
//                                     placeholder="Enter your phone number"
//                                 />
//                             </div>

//                             {/* Business Name */}
//                             <div>
//                                 <label htmlFor="business_name" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                                     <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                                         <Building2 size={16} />
//                                     </span>
//                                     Business Name (Optional)
//                                 </label>
//                                 <input
//                                     id="business_name"
//                                     type="text"
//                                     {...register('business_name')}
//                                     disabled={!isEditing}
//                                     className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400 disabled:bg-gray-50 disabled:text-gray-600"
//                                     placeholder="Enter your business name"
//                                 />
//                             </div>

//                             {/* Address */}
//                             <div>
//                                 <label htmlFor="address" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
//                                     <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
//                                         <MapPin size={16} />
//                                     </span>
//                                     Address (Optional)
//                                 </label>
//                                 <textarea
//                                     id="address"
//                                     {...register('address')}
//                                     disabled={!isEditing}
//                                     rows={3}
//                                     className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400 disabled:bg-gray-50 disabled:text-gray-600"
//                                     placeholder="Enter your address"
//                                 />
//                             </div>
//                         </div>

//                         {/* Action Buttons */}
//                         {isEditing && (
//                             <div className="px-6 pb-6 flex gap-3">
//                                 <button
//                                     type="button"
//                                     onClick={handleCancel}
//                                     className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
//                                     disabled={isSaving}
//                                 >
//                                     <X size={18} />
//                                     Cancel
//                                 </button>
//                                 <button
//                                     type="submit"
//                                     disabled={isSaving || !isDirty}
//                                     className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                                 >
//                                     {isSaving ? (
//                                         <>
//                                             <Loader className="animate-spin" size={18} />
//                                             Saving...
//                                         </>
//                                     ) : (
//                                         <>
//                                             <Save size={18} />
//                                             Save Changes
//                                         </>
//                                     )}
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </form>
//             </div>

//             <style >{`
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(-10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-slideIn {
//           animation: slideIn 0.3s ease-out;
//         }
//       `}</style>
//         </div>
//     );
// };

// export default Profile;





import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
    User,
    Mail,
    Phone,
    Building2,
    MapPin,
    Edit2,
    Save,
    X,
    Camera,
    Loader,
    CheckCircle,
    AlertCircle,
    Shield,
} from 'lucide-react';
import { useProfile } from '../hooks/useProfile';
import { useTransactions } from '../hooks/useTransactions';
import { supabase } from '../lib/supabase';
import { useTranslation } from "react-i18next";

const Profile = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { profile, updateProfile, loading: profileLoading } = useProfile();
    const { user, transactions } = useTransactions();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const [saveError, setSaveError] = useState('');
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

    const { register, handleSubmit, reset, watch, formState: { errors, isDirty } } = useForm({
        defaultValues: {
            full_name: '',
            phone_number: '',
            business_name: '',
            address: '',
        }
    });

    const avatarFile = watch('avatar');

    useEffect(() => {
        if (profile) {
            reset({
                full_name: profile.full_name || '',
                phone_number: profile.phone_number || '',
                business_name: profile.business_name || '',
                address: profile.address || '',
            });
            if (profile.avatar_url) {
                setAvatarPreview(profile.avatar_url);
            }
        }
    }, [profile, reset]);

    useEffect(() => {
        if (avatarFile && avatarFile.length > 0) {
            const file = avatarFile[0];
            setAvatarPreview(URL.createObjectURL(file));
        }
    }, [avatarFile]);

    const userStats = React.useMemo(() => {
        const totalLent = transactions.reduce((sum, t) => sum + t.amount, 0);
        const totalReceived = transactions.reduce((sum, t) =>
            sum + t.payments.reduce((p, x) => p + x.amount, 0)
            , 0);

        const activeLoans = transactions.filter(
            t => t.status === "Pending" || t.status === "Overdue"
        ).length;

        return {
            totalTransactions: transactions.length,
            totalLent,
            totalReceived,
            activeLoans,
            memberSince: user?.created_at
                ? new Date(user.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
                : 'N/A'
        };

    }, [transactions, user]);

    const onSubmit = async (data) => {
        setIsSaving(true);
        setSaveError('');
        setSaveSuccess(false);

        try {
            let avatarUrl = profile?.avatar_url;

            if (data.avatar && data.avatar.length > 0 && user) {
                setIsUploadingAvatar(true);

                const file = data.avatar[0];
                const ext = file.name.split('.').pop();
                const filename = `${user.id}-${Date.now()}.${ext}`;
                const filePath = `avatars/${filename}`;

                const { error: uploadError } = await supabase.storage
                    .from("user-avatars")
                    .upload(filePath, file, {
                        upsert: true,
                        contentType: file.type || 'image/png'
                    });

                if (uploadError) throw uploadError;

                const { data: urlData } = supabase.storage
                    .from("user-avatars")
                    .getPublicUrl(filePath);

                avatarUrl = urlData.publicUrl;
                setIsUploadingAvatar(false);
            }

            const updateData = {
                full_name: data.full_name,
                phone_number: data.phone_number,
                business_name: data.business_name,
                address: data.address,
                avatar_url: avatarUrl
            };

            await updateProfile(updateData);
            setSaveSuccess(true);
            setIsEditing(false);

            setTimeout(() => setSaveSuccess(false), 3000);

        } catch (err) {
            console.error(err);
            setSaveError(err.message || "Failed to update profile.");
        }

        setIsSaving(false);
    };

    const handleCancel = () => {
        reset();
        setIsEditing(false);
        setSaveError('');
        if (profile?.avatar_url) {
            setAvatarPreview(profile.avatar_url);
        }
    };

    if (profileLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>{t("profile.messages.loading")}</p>
            </div>
        );
    }

    const userInitial = profile?.full_name
        ? profile.full_name.charAt(0).toUpperCase()
        : (user?.email?.charAt(0).toUpperCase() || 'U');

    return (
        <div className="min-h-screen p-1 md:p-6 pb-3">
            <div className="max-w-4xl mx-auto space-y-6">

                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                            {t("profile.title")}
                        </h1>
                        <p className="text-gray-600">{t("profile.subtitle")}</p>
                    </div>

                    {!isEditing && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="flex items-center gap-2 px-1 py-2 bg-emerald-500 text-white font-semibold rounded-lg"
                        >
                            <Edit2 size={20} />
                            {t("profile.editProfile")}
                        </button>
                    )}
                </div>

                {saveSuccess && (
                    <div className="bg-emerald-50 p-4 border-l-4 border-emerald-500 rounded-xl flex gap-3">
                        <CheckCircle className="text-emerald-600" />
                        <p>{t("profile.messages.success")}</p>
                    </div>
                )}

                {saveError && (
                    <div className="bg-red-50 p-4 border-l-4 border-red-500 rounded-xl flex gap-3">
                        <AlertCircle className="text-red-600" />
                        <p>{saveError}</p>
                    </div>
                )}

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">
                    <div className="h-14 bg-gradient-to-r from-emerald-500 to-teal-500"></div>

                    <div className="px-4 sm:px-6 pb-6 -mt-16">

                        {/* TOP SECTION: Avatar + Name */}
                        <div className="flex flex-col md:flex-row md:items-end items-center gap-6">

                            {/* Avatar */}
                            <div className="relative flex-shrink-0">
                                {avatarPreview ? (
                                    <img
                                        src={avatarPreview}
                                        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-lg object-cover"
                                    />
                                ) : (
                                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-emerald-500 text-white flex items-center justify-center text-3xl sm:text-4xl font-bold">
                                        {userInitial}
                                    </div>
                                )}

                                {isEditing && (
                                    <label className="absolute bottom-0 right-0 p-2 bg-emerald-600 text-white rounded-full cursor-pointer">
                                        <Camera size={18} />
                                        <input type="file" {...register("avatar")} className="hidden" />
                                    </label>
                                )}
                            </div>

                            {/* User Info */}
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-xl sm:text-2xl font-bold">{profile?.full_name}</h2>

                                <p className="text-gray-600 text-sm sm:text-base">{user?.email}</p>

                                <p className="text-xs sm:text-sm text-gray-600 flex items-center justify-center md:justify-start gap-1 mt-1">
                                    <Shield size={14} className="text-emerald-600" />
                                    {t("profile.stats.memberSince")} {userStats.memberSince}
                                </p>
                            </div>
                        </div>

                        {/* STATS GRID */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">

                            <div className="bg-emerald-50 p-3 sm:p-4 rounded-xl">
                                <p className="text-[10px] sm:text-xs text-emerald-700 font-semibold">{t("profile.stats.totalLoans")}</p>
                                <p className="text-xl sm:text-2xl font-bold">{userStats.totalTransactions}</p>
                            </div>

                            <div className="bg-blue-50 p-3 sm:p-4 rounded-xl">
                                <p className="text-[10px] sm:text-xs text-blue-700 font-semibold">{t("profile.stats.totalLent")}</p>
                                <p className="text-xl sm:text-2xl font-bold">₹{Math.round(userStats.totalLent)}</p>
                            </div>

                            <div className="bg-teal-50 p-3 sm:p-4 rounded-xl">
                                <p className="text-[10px] sm:text-xs text-teal-700 font-semibold">{t("profile.stats.received")}</p>
                                <p className="text-xl sm:text-2xl font-bold">₹{userStats.totalReceived}</p>
                            </div>

                            <div className="bg-amber-50 p-3 sm:p-4 rounded-xl">
                                <p className="text-[10px] sm:text-xs text-amber-700 font-semibold">{t("profile.stats.activeLoans")}</p>
                                <p className="text-xl sm:text-2xl font-bold">{userStats.activeLoans}</p>
                            </div>

                        </div>
                    </div>

                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">

                        <div className="px-6 py-4 bg-gray-50 border-b flex items-center gap-3">
                            <div className="p-2 bg-emerald-500 text-white rounded-lg">
                                <User size={18} />
                            </div>
                            <h3 className="text-lg font-bold">{t("profile.formHeading")}</h3>
                        </div>

                        <div className="p-6 space-y-5">

                            <div>
                                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-1">
                                    <User size={16} className="text-emerald-600" />
                                    {t("profile.fullName")}
                                </label>

                                <input
                                    type="text"
                                    {...register("full_name", {
                                        required: t("profile.messages.fullNameRequired")
                                    })}
                                    disabled={!isEditing}
                                    placeholder={t("profile.placeholders.fullName")}
                                    className={`w-full px-4 py-3 border-2 rounded-xl ${errors.full_name ? "border-red-500" : "border-gray-200"} disabled:bg-gray-100`}
                                />

                                {errors.full_name && (
                                    <p className="text-red-600 text-xs mt-1">{errors.full_name.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-semibold flex items-center gap-2 mb-1">
                                    <Mail size={16} />
                                    {t("profile.email")}
                                </label>
                                <input
                                    value={user?.email}
                                    disabled
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-100"
                                />
                                <p className="text-xs mt-1 ml-4 text-red-500">{t("profile.emailNote")}</p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold flex items-center gap-2 mb-1">
                                    <Phone size={16} className="text-emerald-600" />
                                    {t("profile.phone")}
                                </label>
                                <input
                                    type="tel"
                                    {...register("phone_number")}
                                    disabled={!isEditing}
                                    placeholder={t("profile.placeholders.phone")}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl disabled:bg-gray-100"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold flex items-center gap-2 mb-1">
                                    <Building2 size={16} className="text-emerald-600" />
                                    {t("profile.business")}
                                </label>
                                <input
                                    type="text"
                                    {...register("business_name")}
                                    disabled={!isEditing}
                                    placeholder={t("profile.placeholders.business")}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl disabled:bg-gray-100"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold flex items-center gap-2 mb-1">
                                    <MapPin size={16} className="text-emerald-600" />
                                    {t("profile.address")}
                                </label>
                                <textarea
                                    rows="3"
                                    {...register("address")}
                                    disabled={!isEditing}
                                    placeholder={t("profile.placeholders.address")}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl disabled:bg-gray-100"
                                ></textarea>
                            </div>
                        </div>

                        {isEditing && (
                            <div className="px-6 py-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="flex-1 py-3 bg-gray-100 rounded-xl flex items-center justify-center gap-2"
                                >
                                    <X size={18} />
                                    {t("profile.buttons.cancel")}
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 py-3 bg-emerald-500 text-white rounded-xl flex items-center justify-center gap-2"
                                >
                                    {isSaving ? (
                                        <>
                                            <Loader size={18} className="animate-spin" />
                                            {t("profile.buttons.saving")}
                                        </>
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            {t("profile.buttons.saveChanges")}
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
