import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { User, Phone, IndianRupee, Percent, Calendar, FileText, Landmark, Loader, Camera, AlertCircle, ArrowLeft, DollarSign, TrendingUp, Edit3 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatCurrency, calculateLoanTermSummary } from '../constants';

// -------------------- InputField Component --------------------
const InputField = ({ label, name, type, icon, error, register }) => {
  const isDate = type === 'date';
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold text-gray-700 flex items-center mb-2">
        <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
          {icon}
        </span>
        <span>{label}</span>
      </label>
      <input
        id={name}
        type={isDate ? 'text' : type}
        onFocus={isDate ? (e) => (e.target.type = 'date') : undefined}
        onBlur={
          isDate
            ? (e) => {
              if (!e.target.value) e.target.type = 'text';
            }
            : undefined
        }
        placeholder={isDate ? 'Click to select date' : undefined}
        step={type === 'number' ? '0.01' : undefined}
        {...register}
        className={`w-full px-4 py-3 bg-white border-2 ${error ? 'border-red-400 focus:ring-red-300' : 'border-emerald-200 focus:ring-emerald-300'
          } rounded-xl focus:ring-2 focus:border-emerald-500 transition-all duration-200 text-gray-900 placeholder-gray-400`}
      />
      {error && (
        <div className="flex items-center mt-1 text-red-600 text-xs font-medium">
          <AlertCircle size={14} className="mr-1" />
          {error}
        </div>
      )}
    </div>
  );
};

// -------------------- EditTransaction Component --------------------
const EditTransaction = () => {
  const { id } = useParams();
  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm();
  const { getTransactionById, updateTransaction, user } = useTransactions();
  const navigate = useNavigate();

  const [transactionToEdit, setTransactionToEdit] = useState(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  const [calculationResult, setCalculationResult] = useState(null);

  const borrowerPhoto = watch('borrowerPhoto');
  const watchedFields = watch(['amount', 'interestRate', 'interestType', 'interestPeriod', 'startDate', 'dueDate']);

  const amount = watch('amount');
  const interestRate = watch('interestRate');
  const interestType = watch('interestType');
  const interestPeriod = watch('interestPeriod');
  const startDate = watch('startDate');
  const dueDate = watch('dueDate');

  useEffect(() => {
    if (amount && interestRate && interestType && interestPeriod && startDate && dueDate && Number(interestRate) > 0) {
      const result = calculateLoanTermSummary(
        Number(amount),
        Number(interestRate),
        interestType,
        interestPeriod,
        startDate,
        dueDate
      );
      setCalculationResult(result);
    } else {
      setCalculationResult(null);
    }
  }, [amount, interestRate, interestType, interestPeriod, startDate, dueDate]);


  useEffect(() => {
    const tx = getTransactionById(id);
    if (tx) {
      setTransactionToEdit(tx);
      reset(tx);
      if (tx.borrowerPhotoUrl) setPhotoPreview(tx.borrowerPhotoUrl);
    }
  }, [id]);   // ✅ run only when id changes


  useEffect(() => {
    if (borrowerPhoto && borrowerPhoto.length > 0) {
      const file = borrowerPhoto[0];
      setPhotoPreview(URL.createObjectURL(file));
    }
  }, [borrowerPhoto]);

  const onSubmit = async (data) => {
    if (!transactionToEdit) {
      setSubmitError('Original transaction not found.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      let borrowerPhotoUrl = transactionToEdit.borrowerPhotoUrl;
      const photoFile = data.borrowerPhoto?.[0];

      if (photoFile && user) {
        const fileExt = photoFile.name.split('.').pop();
        const fileName = `${Date.now()}.${fileExt}`;
        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage.from('borrower-photos').upload(filePath, photoFile);
        if (uploadError) throw new Error(`Photo upload failed: ${uploadError.message}`);

        const { data: urlData } = supabase.storage.from('borrower-photos').getPublicUrl(filePath);
        borrowerPhotoUrl = urlData.publicUrl;
      }

      const amount = parseFloat(String(data.amount));
      const interestRate = data.interestRate ? parseFloat(String(data.interestRate)) : undefined;

      if (isNaN(amount) || amount <= 0) throw new Error('Invalid amount provided.');
      if (interestRate !== undefined && isNaN(interestRate)) throw new Error('Invalid interest rate provided.');

      const updatedTransaction = {
        ...transactionToEdit,
        ...data,
        amount: amount,
        interestRate: interestRate,
        interestPeriod: interestRate ? data.interestPeriod : undefined,
        interestType: interestRate ? data.interestType : undefined,
        borrowerPhotoUrl: borrowerPhotoUrl,
      };

      delete updatedTransaction.borrowerPhoto;

      await updateTransaction(updatedTransaction);
      navigate(`/transaction/${id}`);
    } catch (error) {
      console.error('Failed to update transaction', error);
      setSubmitError(error.message || 'An unknown error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!transactionToEdit) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center pb-32">
        <div className="text-center space-y-4">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg animate-pulse"></div>
            <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600"></div>
          </div>
          <p className="text-gray-700 font-semibold text-lg">Loading transaction...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Enhanced Header */}
      <header className="sticky top-0 z-10 bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg">
        <div className="flex items-center px-4 md:px-6 py-4 gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-emerald-600 rounded-lg transition-all duration-200 hover:scale-110"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Edit3 size={20} className="text-white" />
              <h2 className="text-2xl font-bold text-white">Edit Loan Details</h2>
            </div>
            <p className="text-emerald-100 text-sm">Update loan information for {transactionToEdit.borrowerName}</p>
          </div>
        </div>
      </header>

      <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 p-4 md:p-6 pb-32">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* Borrower Details Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4 flex items-center gap-3">
                <div className="p-2 bg-emerald-500 text-white rounded-lg">
                  <User size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Borrower Details</h3>
              </div>

              <div className="p-6 space-y-4">
                <InputField
                  label="Borrower Name"
                  name="borrowerName"
                  type="text"
                  icon={<User size={18} />}
                  register={register('borrowerName', { required: 'Name is required' })}
                  error={errors.borrowerName?.message}
                />
                <InputField
                  label="Mobile Number"
                  name="borrowerPhone"
                  type="tel"
                  icon={<Phone size={18} />}
                  register={register('borrowerPhone', { required: 'Phone number is required' })}
                  error={errors.borrowerPhone?.message}
                />

                {/* Photo Upload */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 flex items-center mb-2">
                    <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
                      <Camera size={18} />
                    </span>
                    <span>Security / Mortgaged Item Photo</span>
                  </label>
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border-2 border-dashed border-emerald-200 hover:border-emerald-400 transition-colors">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="w-24 h-24 rounded-xl object-cover shadow-md" />
                    ) : (
                      <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center text-emerald-400 border-2 border-emerald-200">
                        <Camera size={40} />
                      </div>
                    )}
                    <div>
                      <input type="file" id="borrowerPhoto" accept="image/*" {...register('borrowerPhoto')} className="hidden" />
                      <label
                        htmlFor="borrowerPhoto"
                        className="cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 inline-block"
                      >
                        {photoPreview ? 'Change Photo' : 'Upload Photo'}
                      </label>
                      <p className="text-xs text-gray-500 mt-2">JPG, PNG up to 5MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Loan Details Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-4 flex items-center gap-3">
                <div className="p-2 bg-teal-500 text-white rounded-lg">
                  <IndianRupee size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Loan Details</h3>
              </div>

              <div className="p-6 space-y-4">
                <InputField
                  label="Amount Lent"
                  name="amount"
                  type="number"
                  icon={<IndianRupee size={18} />}
                  register={register('amount', {
                    required: 'Amount is required',
                    valueAsNumber: true,
                    min: { value: 1, message: 'Amount must be greater than 0' },
                  })}
                  error={errors.amount?.message}
                />

                {/* Interest Rate */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="md:col-span-3">
                    <InputField
                      label="Interest Rate (%)"
                      name="interestRate"
                      type="number"
                      icon={<Percent size={18} />}
                      register={register('interestRate')}
                      error={errors.interestRate?.message}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="interestPeriod" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
                      <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
                        <Calendar size={18} />
                      </span>
                      <span>Period</span>
                    </label>
                    <select
                      id="interestPeriod"
                      {...register('interestPeriod')}
                      className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 bg-white text-gray-900 font-medium transition-all"
                    >
                      <option value="Monthly">Monthly</option>
                      <option value="Yearly">Yearly</option>
                    </select>
                  </div>
                </div>

                {/* Interest Type */}
                {/* <div>
                  <label className="text-sm font-semibold text-gray-700 mb-3 block">Interest Type</label>
                  <div className="flex gap-4">
                    {['Simple', 'Compound'].map((type) => (
                      <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                        <div className="relative">
                          <input
                            type="radio"
                            value={type}
                            {...register('interestType')}
                            className="sr-only"
                          />
                          <div className="w-5 h-5 border-2 border-emerald-300 rounded-full group-hover:border-emerald-500 transition-colors" />
                          <div className="absolute inset-0.5 bg-emerald-500 rounded-full scale-0 group-has-[:checked]:scale-75 transition-transform" />
                        </div>
                        <span className="text-gray-700 font-medium">{type}</span>
                      </label>
                    ))}
                  </div>
                </div> */}

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="Start Date"
                    name="startDate"
                    type="date"
                    icon={<Calendar size={18} />}
                    register={register('startDate', { required: 'Start date is required' })}
                    error={errors.startDate?.message}
                  />
                  <InputField
                    label="Due Date"
                    name="dueDate"
                    type="date"
                    icon={<Calendar size={18} />}
                    register={register('dueDate', { required: 'Due date is required' })}
                    error={errors.dueDate?.message}
                  />
                </div>

                {/* Payment Type */}
                <div>
                  <label htmlFor="paymentType" className="text-sm font-semibold text-gray-700 flex items-center mb-2">
                    <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
                      <Landmark size={18} />
                    </span>
                    <span>Payment Type</span>
                  </label>
                  <select
                    id="paymentType"
                    {...register('paymentType', { required: true })}
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 bg-white text-gray-900 font-medium transition-all"
                  >
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Loan Summary */}
            {calculationResult && calculationResult.totalPayable > 0 && (
              <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl shadow-lg p-6 text-white border border-emerald-400/30">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp size={24} />
                  <h4 className="text-xl font-bold">Updated Loan Summary</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-emerald-100 text-sm mb-1">Total Interest</p>
                    <p className="text-2xl font-bold">{formatCurrency(calculationResult.totalInterest)}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30">
                    <p className="text-emerald-100 text-sm mb-1">Total Payable</p>
                    <p className="text-2xl font-bold">{formatCurrency(calculationResult.totalPayable)}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
              <label htmlFor="notes" className="text-sm font-semibold text-gray-700 flex items-center mb-3">
                <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
                  <FileText size={18} />
                </span>
                <span>Additional Notes</span>
              </label>
              <textarea
                id="notes"
                {...register('notes')}
                rows={3}
                placeholder="Add any additional details about this loan..."
                className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all bg-white text-gray-900 placeholder-gray-400"
              />
            </div>

            {/* Error Alert */}
            {submitError && (
              <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-4 flex gap-3">
                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-red-900">Error</h4>
                  <p className="text-red-700 text-sm">{submitError}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting && <Loader className="animate-spin" size={20} />}
              {isSubmitting ? 'Updating Transaction...' : 'Update Transaction'}
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        input[type='radio']:checked + div {
          @apply border-emerald-500 bg-emerald-500;
        }
      `}</style>
    </>
  );
};

export default EditTransaction;
