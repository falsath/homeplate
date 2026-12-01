import { axiosInstance } from './axiosInstance';
import type{
  ApiResponse,
  RegisterPayload,
  RegisterResponseData,
  VerifyOtpPayload,
  VerifyOtpResponseData,
  LoginPayload,
  LoginResponseData,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from '../types/auth.types';

export const authApi = {
  register: async (payload: RegisterPayload): Promise<ApiResponse<RegisterResponseData>> => {
    const response = await axiosInstance.post<ApiResponse<RegisterResponseData>>(
      '/users/register',
      payload
    );
    return response.data;
  },

  verifyOtp: async (payload: VerifyOtpPayload): Promise<ApiResponse<VerifyOtpResponseData>> => {
    const response = await axiosInstance.post<ApiResponse<VerifyOtpResponseData>>(
      '/users/verify-otp',
      payload
    );
    return response.data;
  },

  resendOtp: async (email: string): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      '/users/resend-otp',
      { email }
    );
    return response.data;
  },

  login: async (payload: LoginPayload): Promise<ApiResponse<LoginResponseData>> => {
    const response = await axiosInstance.post<ApiResponse<LoginResponseData>>(
      '/users/login',
      payload
    );
    return response.data;
  },

  forgotPassword: async (payload: ForgotPasswordPayload): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      '/users/forgot-password',
      payload
    );
    return response.data;
  },

  resetPassword: async (payload: ResetPasswordPayload): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      '/users/reset-password',
      payload
    );
    return response.data;
  },
};