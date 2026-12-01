import React, { useState } from "react";
import { useLocation,Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/auth.api";

export const ResetPassword=()=>{
    const location=useLocation();
    const navigate=useNavigate();

    const passedEmail=(location.state as {email?:string})?.email || "";
    
    const  [email,setEmail]=useState<string>(passedEmail);
    const [otp,setOtp]=useState<string>('');
    const [newPassword,setNewPassword]=useState<string>('');
    const [loading,setLoading]=useState<boolean>(false);
    const [errorMessage,setErrorMessage]=useState<string>('');

    const handleSubmit=async (e:React.SyntheticEvent<HTMLFormElement>)=>{
         e.preventDefault();
         setErrorMessage('');
         setLoading(true);

        try {
            const response=await authApi.resetPassword({
                email,
                otp,
                newPassword,
            });

            if(response.success){
                navigate('/login');

            }
            
        } catch (error:any) {
            const msg=error.response?.data?.message || error.message || 'failed to reset password...please try again';
            setErrorMessage(msg)
            
        }finally{
            setLoading(false);

        }
    }
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 border border-gray-100">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
          <p className="text-sm text-gray-500 mt-2">
            Enter the OTP sent to your email and set a new password
          </p>
        </div>
        {errorMessage && (
          <div className="mb-5 p-3 rounded-lg text-sm bg-red-50 border border-red-200 text-red-700">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg outline-none focus:border-amber-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              OTP Code
            </label>
            <input
              type="text"
              required
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.trim())}
              placeholder="6-digit code"
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg outline-none focus:border-amber-500 text-sm tracking-widest text-center font-semibold"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg outline-none focus:border-amber-500 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-sm transition disabled:opacity-50 text-sm"
          >
            {loading ? 'Resetting Password...' : 'Reset Password'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <Link to="/login" className="text-amber-600 hover:text-amber-700 font-medium">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

    

