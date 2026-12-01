import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api/auth.api';

export const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit=async (e:React.SyntheticEvent<HTMLFormElement>)=>{
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
        const response=await authApi.forgotPassword({email});

        if(response.success){
            navigate('/reset-password',{state:{email}})
        }
        
    } catch (error:any) {

        const msg=error.response?.data?.message || error.message || 'Failed to process request.please try again.';
        setErrorMessage(msg);
        
    }finally{
        setLoading(false);

    }
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 border border-gray-100">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Forgot Password</h1>
          <p className="text-sm text-gray-500 mt-2">
            Enter your registered email address to receive a recovery OTP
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

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-sm transition disabled:opacity-50 text-sm"
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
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
  }