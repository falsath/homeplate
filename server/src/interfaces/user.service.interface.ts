import {
  RegisterUserDto,
  RegisterUserResponseDto,
  VerifyOtpDto,
  VerifyOtpResponseDto,
  LoginDto,
  LoginResponseDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  ResendOtpDto,
} from '../types/user.types';

export interface IUserService {
  registerUser(dto: RegisterUserDto): Promise<RegisterUserResponseDto>;
  verifyOtp(dto: VerifyOtpDto): Promise<VerifyOtpResponseDto>;
  resendOtp(dto: ResendOtpDto): Promise<void>;
  loginUser(dto: LoginDto): Promise<LoginResponseDto>;
  forgotPassword(dto: ForgotPasswordDto): Promise<void>;
  resetPassword(dto: ResetPasswordDto): Promise<void>;
}