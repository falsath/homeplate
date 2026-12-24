import React, { useState,useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api/auth.api';
import { getErrorMessage } from '../utils/errorHandler';

export const VerifyOtp: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  
  const passedEmail = (location.state as { email?: string })?.email || '';

  const [email, setEmail] = useState<string>(passedEmail);
  const [otp, setOtp] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [resending, setResending] = useState<boolean>(false);
  const [timer,setTimer]=useState<number>(60);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(()=>{
    if(timer<=0) return;

    const interval=setInterval(()=>{
      setTimer((prev)=>prev-1);
    },1000)

    return ()=>clearInterval(interval);
  },[timer]);

  const formatTime=(seconds:number):string=>{
    const mins=Math.floor(seconds/60);
    const secs=seconds%60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  const handleVerify = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      const response = await authApi.verifyOtp({ email, otp });
      if (response.success) {
        setMessage({ text: 'Account verified successfully! Redirecting to login...', type: 'success' });
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      }
    } catch (error: unknown) {
        setMessage({
         text: getErrorMessage(error, 'OTP verification failed'),
         type: 'error',
        });
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0 || resending) return;

    if (!email) {
      setMessage({ text: 'Please enter your email to resend OTP', type: 'error' });
      return;
    }

    setMessage(null);
    setResending(true);

    try {
      const response = await authApi.resendOtp(email);
      if (response.success) {
        setMessage({ text: 'A new OTP has been sent to your email', type: 'success' });
        setTimer(60);
      }
    } catch (error: unknown) {
      setMessage({
        text: getErrorMessage(error, 'Failed to resend OTP'),
        type: 'error',
      });
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 border border-gray-100">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Verify Your Account</h1>
          <p className="text-sm text-gray-500 mt-2">
            Enter the 6-digit OTP code sent to your email
          </p>
        </div>

        {message && (
          <div
            className={`mb-5 p-3 rounded-lg text-sm border ${
              message.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-700'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">OTP Code</label>
            <input
              type="text"
              required
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.trim())}
              placeholder="6-digit code"
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg outline-none focus:border-amber-500 tracking-widest text-center text-lg font-semibold"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg disabled:opacity-50 transition"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm">

          {timer > 0 ? (
            <span className="text-gray-500">
              Resend OTP in{' '}
              <span className="font-semibold text-amber-600">{formatTime(timer)}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={resending}
              className="text-amber-600 hover:text-amber-700 font-medium disabled:opacity-50 cursor-pointer"
            >
              {resending ? 'Sending...' : 'Resend OTP'}
            </button>
          )}

          <Link to="/login" className="text-gray-500 hover:text-gray-700">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};