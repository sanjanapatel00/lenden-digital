import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { BookText, Smartphone, Shield, Lock } from 'lucide-react';

const Auth = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [mode, setMode] = useState('signIn');
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const handleAuthAction = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (mode === 'signIn') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else if (mode === 'signUp') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: fullName,
              phone_number: phoneNumber,
            },
          },
        });
        if (error) throw error;
        setMessage('Registration successful! Please check your email to confirm your account.');
      } else if (mode === 'forgotPassword') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });
        if (error) throw error;
        setMessage('Password reset instructions have been sent to your email.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">

      {/* Left Side - Illustration & Features */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-50 via-white to-teal-50 relative overflow-hidden items-center justify-center p-12">

        {/* Animated Background Circles - Green Theme */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        <div className="relative z-10 max-w-lg">
          {/* Animated Illustration - Computer Security */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              {/* Computer Monitor */}
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 animate-float">
                <div className="bg-gradient-to-br from-emerald-100 to-teal-50 rounded-xl p-6 mb-4">
                  {/* Security Icons Row */}
                  <div className="flex justify-around items-center">
                    {/* Lock Icon - Animated */}
                    <div className="relative">
                      <div className="w-16 h-16 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg animate-bounce-slow">
                        <Lock className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-teal-500 rounded-full border-4 border-white flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>

                    {/* Shield Icon - Animated */}
                    <div className="w-16 h-16 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg animate-pulse-slow">
                      <Shield className="w-8 h-8 text-white" />
                    </div>

                    {/* User Group Icon - Animated */}
                    <div className="relative animate-wiggle">
                      <div className="w-16 h-16 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Monitor Stand */}
                <div className="flex justify-center">
                  <div className="w-24 h-4 bg-gray-300 rounded-t-lg"></div>
                </div>
              </div>

              {/* Person Illustration */}
              <div className="absolute -bottom-8 -right-8 animate-float-delayed">
                <div className="relative">
                  {/* Head */}
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full mb-2"></div>
                  {/* Body */}
                  <div className="w-24 h-32 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-t-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Text */}
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">
              100% Safe & Secure
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Use on multiple devices, Setup app lock and download backup without worrying about losing data
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="flex-1 flex items-center justify-center bg-white px-4 py-12 lg:px-8">
        <div className="w-full max-w-md">

          {/* Logo & Welcome Message */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-[#059669] to-[#14b8a6] p-3 rounded-2xl shadow-lg">
                <BookText className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#059669] to-[#14b8a6] bg-clip-text text-transparent mb-2">
              LenDen
            </h1>

            {/* Greeting Icon */}

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {mode === 'signUp' ? 'Create Your Account' : mode === 'forgotPassword' ? 'Reset Password' : 'Welcome to LenDen'}
            </h2>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg">

            {/* Alert Messages */}
            {error && (
              <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg animate-slideIn">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-red-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="ml-3 text-sm text-red-700">{error}</p>
                </div>
              </div>
            )}

            {message && (
              <div className="mb-6 bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg animate-slideIn">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-emerald-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="ml-3 text-sm text-emerald-700">{message}</p>
                </div>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleAuthAction}>

              {mode === 'signUp' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-400"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Smartphone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-400"
                        placeholder="Please enter mobile number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {mode === 'signUp' ? 'Email Address' : 'Email'}
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-400"
                  placeholder="Please enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {mode !== 'forgotPassword' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-400"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              )}

              {/* Info Message */}


              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#059669] to-[#14b8a6] text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>
                      {mode === 'signUp' ? 'Create Account' : mode === 'forgotPassword' ? 'Send Reset Link' : 'Login'}
                    </span>
                  </>
                )}
              </button>
            </form>

            {/* Mode Toggle */}
            <div className="mt-6 text-center">
              {mode !== 'forgotPassword' ? (
                <>
                  {mode === 'signIn' && (
                    <button
                      onClick={() => {
                        setMode('forgotPassword');
                        setError(null);
                        setMessage(null);
                      }}
                      className="text-sm text-[#059669] hover:text-[#047857] font-medium mb-3 block w-full"
                    >
                      Forgot your password?
                    </button>
                  )}
                  <p className="text-sm text-gray-600">
                    {mode === 'signIn' ? "Don't have an account? " : 'Already have an account? '}
                    <button
                      onClick={() => {
                        setMode(mode === 'signIn' ? 'signUp' : 'signIn');
                        setError(null);
                        setMessage(null);
                      }}
                      className="font-semibold text-[#059669] hover:text-[#047857] transition-colors"
                    >
                      {mode === 'signIn' ? 'Sign Up' : 'Sign In'}
                    </button>
                  </p>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMode('signIn');
                    setError(null);
                    setMessage(null);
                  }}
                  className="text-sm font-medium text-[#059669] hover:text-[#047857] transition-colors inline-flex items-center"
                >
                  ← Back to Sign In
                </button>
              )}
            </div>

            {/* Terms & Privacy */}
            <div className="mt-4 -mb-5 pt-1 border-t border-gray-200 text-center">
              {/* <p className="text-xs text-gray-500">
                By continuing, you agree to our{' '}
                <a href="#" className="text-[#059669] hover:underline font-medium">Terms of service</a>
                {' '}and{' '}
                <a href="#" className="text-[#059669] hover:underline font-medium">Privacy Policy</a>
              </p> */}


              <p>Made with ❤ By UDM Techno</p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style >{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }

        @keyframes slideIn {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-wiggle {
          animation: wiggle 2.5s ease-in-out infinite;
        }

        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Auth;
