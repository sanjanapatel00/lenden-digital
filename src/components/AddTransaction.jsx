





import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { useProfile } from '../hooks/useProfile';
import { pickContactNative } from "../utils/contactPicker";
import ContactModal from "../components/ContactModal";
import {
  User,
  Phone,
  IndianRupee,
  Percent,
  Calendar,
  FileText,
  Landmark,
  Loader,
  Camera,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';

import { supabase } from '../lib/supabase';
import { formatCurrency, formatDate } from '../constants';
import { PaymentType, InterestPeriod, InterestType } from '../types';
import { Contact } from "lucide-react";
import { useTranslation } from "react-i18next";


// --------------------- INPUT FIELD ----------------------
const InputField = ({ label, name, type, icon, error, register }) => {
  const isDate = type === 'date';

  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 flex items-center mb-2">
        <span className="p-2 bg-emerald-50 rounded-lg text-emerald-600 mr-2">
          {icon}
        </span>
        <span>{label}</span>
      </label>

      <input
        id={name}
        type={isDate ? 'date' : type}
        onFocus={isDate ? (e) => (e.target.type = 'date') : undefined}
        onBlur={
          isDate
            ? (e) => { if (!e.target.value) e.target.type = 'date'; }
            : undefined
        }
        placeholder={isDate ? 'Click to select date' : undefined}
        step={type === 'number' ? '0.01' : undefined}
        {...register}
        className={`w-full px-4 py-3 bg-white border-2 ${error
          ? 'border-red-400 focus:ring-red-300'
          : 'border-emerald-200 focus:ring-emerald-300'
          } rounded-xl focus:ring-2 focus:border-emerald-500 transition-all`}
      />

      {error && (
        <p className="mt-1 text-xs flex items-center text-red-600">
          <AlertCircle size={14} className="mr-1" />
          {error}
        </p>
      )}
    </div>
  );
};



// -------------------- MAIN COMPONENT ----------------------
const AddTransaction = () => {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      borrowerPhone: "+91 ",
      interestType: InterestType.Simple,
      interestPeriod: InterestPeriod.Monthly,
      startDate: new Date().toISOString().split('T')[0],
    },
  });

  const { addTransaction } = useTransactions();
  const { profile } = useProfile();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submissionSuccessData, setSubmissionSuccessData] = useState(null);
  const [calculationResult, setCalculationResult] = useState(null);

  const amount = watch("amount");
  const interestRate = watch("interestRate");
  const interestPeriod = watch("interestPeriod");
  const startDate = watch("startDate");
  const dueDate = watch("dueDate");


  async function handlePickContactButton() {
    const result = await pickContactNative();

    if (result.autoFilled) {
      setValue("borrowerName", result.name);
      setValue("borrowerPhone", result.phone);
      return;
    }

    console.log("Contact picker fallback triggered:", result.reason);

    // Open manual modal
    setModalOpen(true);
  }





  // ---------------------- INTEREST CALCULATION --------------------
  useEffect(() => {
    if (!amount || !interestRate || !startDate || !dueDate) {
      setCalculationResult(null);
      return;
    }

    const start = new Date(startDate);
    const due = new Date(dueDate);

    const diffInMs = due - start;
    const totalDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

    if (totalDays <= 0) {
      setCalculationResult(null);
      return;
    }

    // Cycle days based on period
    let cycleDays = 30;

    if (interestPeriod === "Daily") cycleDays = 1;
    if (interestPeriod === "Weekly") cycleDays = 7;
    if (interestPeriod === "15 Days") cycleDays = 15;  // ⭐ fixed but interest stays same
    if (interestPeriod === "Monthly") cycleDays = 30;
    if (interestPeriod === "Quaterly") cycleDays = 90;
    if (interestPeriod === "Yearly") cycleDays = 365;

    const fullCycles = Math.floor(totalDays / cycleDays);
    const extraDays = totalDays % cycleDays;

    const rate = Number(interestRate) / 100;
    const amt = Number(amount);

    // ⭐ MAIN FIX: Fortnightly should get SAME interest as Monthly/Weekly
    let cycleInterest;

    if (interestPeriod === "Yearly") {
      cycleInterest = amt * rate * 12;
    }
    else {
      // ⭐ SAME interest per cycle for:
      // Weekly (7 days)
      // Fortnightly (15 days)
      // Monthly (30 days)
      cycleInterest = amt * rate;
    }

    // ⭐ Per day interest based on cycle days
    const perDayInterest = cycleInterest / cycleDays;

    const extraInterest = perDayInterest * extraDays;

    const totalInterest = Math.round(cycleInterest * fullCycles + extraInterest);
    const totalPayable = Math.round(amt + totalInterest);

    setCalculationResult({
      totalDays,
      fullCycles,
      extraDays,
      totalInterest,
      totalPayable,
    });
  }, [amount, interestRate, interestPeriod, startDate, dueDate]);










  // ---------------------- PHONE CONTACT PICKER CHECK ----------------------
  // useEffect(() => {
  //   if (!("contacts" in navigator)) {
  //     console.warn("Contact Picker API not supported");
  //   }
  // }, []);



  // ---------------------- AUTO SET INTEREST RATE ----------------------
  useEffect(() => {
    if (profile?.default_interest_rate) {
      setValue("interestRate", profile.default_interest_rate);
    }
  }, [profile?.default_interest_rate]);



  // ---------------------- PHOTO UPLOAD ----------------------
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
    }
  };



  // ---------------------- SUBMIT FORM ----------------------
  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      let borrowerPhotoUrl = null;
      const photoFile = data.borrowerPhoto?.[0];

      // if (photoFile) {
      //   const formData = new FormData();
      //   formData.append("photo", photoFile);

      //   const uploadResponse = await fetch("http://localhost:5000/upload", {
      //     method: "POST",
      //     body: formData,
      //   });

      //   const uploadResult = await uploadResponse.json();
      //   if (!uploadResult.success) {
      //     throw new Error("Photo upload failed");
      //   }

      //   borrowerPhotoUrl = `http://localhost:5000/${uploadResult.path}`;
      // }


      // if (photoFile) {
      //   const fileName = `borrower-${Date.now()}.jpg`;

      //   const { data, error } = await supabase.storage
      //     .from("borrower_photos")
      //     .upload(fileName, photoFile);

      //   if (error) {
      //     console.log(error);
      //     throw new Error("Photo upload failed");
      //   }

      //   const { data: urlData } = supabase.storage
      //     .from("borrower_photos")
      //     .getPublicUrl(fileName);

      //   borrowerPhotoUrl = urlData.publicUrl;
      // }

      if (photoFile) {
        const fileName = `borrower-${Date.now()}.jpg`;

        const { data, error } = await supabase.storage
          .from("borrower-photos")   // ✔️ Correct bucket name
          .upload(fileName, photoFile, {
            contentType: "image/jpeg", // optional but recommended
            upsert: false
          });

        if (error) {
          console.error(error);
          throw new Error("Photo upload failed");
        }

        const { data: publicUrlData } = supabase.storage
          .from("borrower-photos")   // ✔️ Same bucket name
          .getPublicUrl(fileName);

        borrowerPhotoUrl = publicUrlData.publicUrl;
      }

      const interestRate = data.interestRate
        ? parseFloat(String(data.interestRate))
        : undefined;

      const transactionData = {
        ...data,
        interest_rate: interestRate,
        borrower_photo_url: borrowerPhotoUrl,
        borrower_phone: data.borrowerPhone,
        borrower_name: data.borrowerName,
        start_date: data.startDate,
        due_date: data.dueDate,
        interest_period: data.interestPeriod,
        interest_type: data.interestType,
        payment_type: data.paymentType,
      };

      await addTransaction(transactionData);
      setSubmissionSuccessData(data);
    } catch (error) {
      setSubmitError(error.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };



  // ---------------------- SUCCESS SCREEN WHATSAPP MSG ----------------------
  const { profile: lenderProfile } = useProfile();

  const handleSendAcknowledgment = () => {
    if (!submissionSuccessData || !lenderProfile) return;

    const lenderName = lenderProfile.full_name;
    const amt = formatCurrency(submissionSuccessData.amount);
    const date = formatDate(submissionSuccessData.startDate);

    const msg = `Hi ${submissionSuccessData.borrowerName},
This message confirms your loan from ${lenderName}.

Loan Details:
- Amount: ${amt}
- Date: ${date}
- Interest: ${submissionSuccessData.interestRate}% ${submissionSuccessData.interestPeriod}

Please reply 'Yes, I agree'.`;

    const phone = submissionSuccessData.borrowerPhone.replace(/\D/g, '');
    const finalPhone = phone.startsWith("91") ? phone : "91" + phone;

    window.open(`https://wa.me/${finalPhone}?text=${encodeURIComponent(msg)}`);
  };



  // ---------------------- SUCCESS UI ----------------------
  if (submissionSuccessData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-4 text-center text-white">
              <CheckCircle className="w-16 h-16 mx-auto" />
              <h2 className="text-3xl font-bold">{t("add.success.title")}</h2>
              <p>{t("add.success.subtitle")}</p>
            </div>

            <div className="p-4">
              <button
                onClick={handleSendAcknowledgment}
                className="w-full py-4 bg-emerald-600 text-white rounded-xl mb-3 flex justify-center gap-2"
              >
                <MessageSquare size={22} />
                {t("add.buttons.whatsapp")}
              </button>

              <button
                onClick={() => setSubmissionSuccessData(null)}
                className="w-full py-4 bg-white border border-emerald-500 text-emerald-600 rounded-xl"
              >
                {t("add.buttons.addAnother")}
              </button>

              <Link
                to="/"
                className="block w-full text-center py-4 mt-3 bg-gray-100 rounded-xl"
              >
                {t("add.buttons.goHome")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }



  // ---------------------- MAIN FORM UI ----------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 p-1">
      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="mb-4">
          <h1 className="text-3xl mt-1 font-bold text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
            {t("add.title")}
          </h1>
          <p className="text-gray-600">{t("add.subtitle")}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          {/* ------------------- 1. BORROWER SECTION ------------------- */}
          <div className="bg-white rounded-2xl shadow-lg border">
            <div className="bg-emerald-50 px-6 py-4 flex items-center gap-3 border-b">
              <User size={22} className="text-emerald-600" />
              <h3 className="text-lg font-bold">{t("add.sections.borrower")}</h3>
            </div>

            <div className="p-6 space-y-4">

              {/* Borrower Name */}
              <InputField
                label={t("add.fields.name")}
                name="borrowerName"
                type="text"
                icon={<User size={18} />}
                register={register("borrowerName", { required: "Name required" })}
                error={errors.borrowerName?.message}
              />

              <div>
                <label className="text-sm font-semibold text-gray-700 flex items-center mb-2 gap-2">
                  <Phone size={16} className="mr-2 text-emerald-600 " />
                  {t("add.fields.phone")}
                </label>

                <div className="flex gap-2">
                  <input
                    type="tel"
                    placeholder="Phone number"
                    {...register("borrowerPhone",)}
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={handlePickContactButton}
                    className="px-3 bg-emerald-500 text-white rounded-xl"
                    aria-label="Pick contact"
                  >
                    <Contact size={22} />
                  </button>
                </div>

                {errors.borrowerPhone && (
                  <p className="text-xs text-red-600">{errors.borrowerPhone.message}</p>
                )}
              </div>

              <ContactModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSelect={(c) => {
                  if (c.name) setValue("borrowerName", c.name);
                  if (c.phone) setValue("borrowerPhone", c.phone);
                }}
              />


              {/* Photo Upload */}
              <div>
                <label className="text-sm font-semibold flex items-center mb-2">
                  <Camera size={18} className="mr-2 text-emerald-600" />
                  {t("add.fields.photo")}
                </label>

                <div className="flex items-center gap-2 p-3 border border-dashed rounded-xl bg-gray-50">
                  {photoPreview ? (
                    <img src={photoPreview} className="w-24 h-24 rounded-xl object-cover" />
                  ) : (
                    <div className="w-24 h-24 border rounded-xl flex items-center justify-center">
                      <Camera size={32} className="text-emerald-500" />
                    </div>
                  )}

                  <div>
                    <input
                      type="file"
                      id="gallerySelector"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        handleFileSelect(e);
                        setValue("borrowerPhoto", e.target.files);
                      }}
                    />

                    <input
                      type="file"
                      id="cameraSelector"
                      accept="image/"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => {
                        handleFileSelect(e);
                        setValue("borrowerPhoto", e.target.files);
                      }}
                    />

                    <label
                      htmlFor="gallerySelector"
                      className="block cursor-pointer bg-emerald-500 text-white px-4 py-2 rounded-lg mb-2"
                    >
                      {photoPreview ? t("add.buttons.changePhoto") : t("add.buttons.uploadPhoto")}
                    </label>

                    <label
                      htmlFor="cameraSelector"
                      className="block cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg"
                    >
                      {t("add.buttons.takePhoto")}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>



          {/* ------------------- 2. LOAN DETAILS ------------------- */}
          <div className="bg-white rounded-2xl shadow-lg border">
            <div className="bg-teal-50 px-6 py-4 flex items-center gap-3 border-b">
              <IndianRupee size={22} className="text-teal-600" />
              <h3 className="text-lg font-bold">{t("add.sections.loan")}</h3>
            </div>

            <div className="p-6 space-y-4">

              {/* Amount */}
              <InputField
                label={t("add.fields.amount")}
                name="amount"
                type="number"
                icon={<IndianRupee size={18} />}
                register={register("amount", {
                  required: t("add.errors.amountRequired"),
                  valueAsNumber: true,
                  min: { value: 1, message: t("add.errors.amountInvalid") },
                })}
                error={errors.amount?.message}
              />

              {/* Rate + Cycle */}
              <div className="grid md:grid-cols-5 gap-4">
                <div className="md:col-span-3">
                  <InputField
                    label={t("add.fields.rate")}
                    name="interestRate"
                    type="number"
                    icon={<Percent size={18} />}
                    register={register("interestRate")}
                  />
                </div>

                <div className="md:col-span-2 mt-3">
                  <label className="text-sm font-semibold flex items-center mb-2">
                    <Calendar size={18} className="mr-2 text-emerald-600" />
                    {t("add.fields.cycle")}
                  </label>

                  <select
                    {...register("interestPeriod")}
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl"
                  >
                    {Object.values(InterestPeriod).map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid md:grid-cols-2 gap-4">
                <InputField
                  label={t("add.fields.startDate")}
                  name="startDate"
                  type="date"
                  icon={<Calendar size={18} />}
                  register={register("startDate", {
                    required: t("add.errors.startRequired"),
                  })}
                  error={errors.startDate?.message}
                />

                <InputField
                  label={t("add.fields.dueDate")}
                  name="dueDate"
                  type="date"
                  icon={<Calendar size={18} />}
                  register={register("dueDate", {
                    required: t("add.errors.dueRequired"),
                  })}
                  error={errors.dueDate?.message}
                />
              </div>

              {/* Payment Type */}
              <div>
                <label className="text-sm font-semibold flex items-center mb-2">
                  <Landmark size={18} className="mr-2 text-emerald-600" />
                  {t("add.fields.paymentType")}
                </label>

                <select
                  {...register("paymentType")}
                  className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl"
                >
                  {Object.values(PaymentType).map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>



          {/* ------------------- 3. CALCULATION SUMMARY ------------------- */}
          {calculationResult && (
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-6 rounded-2xl text-white shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={24} />
                <h3 className="text-xl font-bold">{t("add.summary.title")}</h3>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/20 rounded-xl p-4">
                  <p className="text-sm">{t("add.summary.days")}</p>
                  <p className="text-2xl font-bold">{calculationResult.totalDays}</p>
                </div>

                <div className="bg-white/20 rounded-xl p-4">
                  <p className="text-sm">{t("add.summary.totalInterest")}</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(calculationResult.totalInterest)}
                  </p>
                </div>

                <div className="bg-white/20 rounded-xl p-4">
                  <p className="text-sm">{t("add.summary.payable")}</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(calculationResult.totalPayable)}
                  </p>
                </div>
              </div>
            </div>
          )}



          {/* ------------------- 4. NOTES ------------------- */}
          <div className="bg-white rounded-2xl shadow-lg border p-6">
            <label className="text-sm font-semibold flex items-center mb-2">
              <FileText size={18} className="mr-2 text-emerald-600" />
              {t("add.fields.notes")}
            </label>

            <textarea
              rows={3}
              {...register("notes")}
              placeholder={t("add.placeholders.notes")}
              className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl"
            />
          </div>



          {/* ------------------- ERROR ALERT ------------------- */}
          {submitError && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl text-red-700">
              {submitError}
            </div>
          )}



          {/* ------------------- SUBMIT BUTTON ------------------- */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 text-white bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl font-bold flex justify-center gap-2"
          >
            {isSubmitting && <Loader className="animate-spin" size={20} />}
            {isSubmitting ? t("add.buttons.saving") : t("add.buttons.save")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
