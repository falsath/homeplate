import { Request, Response } from 'express';
import { IUserService } from '../services/user.service';
import { USER_MESSAGES } from '../constants/user.constants';
import {
  RegisterUserDto,
  RegisterUserResponseDto,
  ApiResponse,
  HttpStatus,
  VerifyOtpDto,
  VerifyOtpResponseDto,
  LoginResponseDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  ResendOtpDto,
} from '../types/user.types';

export class UserController {
  private userService: IUserService;

  constructor(userService: IUserService) {
    this.userService = userService;
  }

  register = async (
    req: Request<{}, {}, RegisterUserDto>,
    res: Response<ApiResponse<RegisterUserResponseDto>>
  ): Promise<void> => {
    try {
      const userData: RegisterUserDto = req.body;
      const registeredUser = await this.userService.registerUser(userData);

      res.status(HttpStatus.CREATED).json({
        success: true,
        message: USER_MESSAGES.REGISTER_SUCCESS,
        data: registeredUser,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';

      res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: errorMessage,
      });
    }
  };

  verifyOtp = async (
    req: Request<{}, {}, VerifyOtpDto>,
    res: Response<ApiResponse<VerifyOtpResponseDto>>
  ): Promise<void> => {
    try {
      const otpDto: VerifyOtpDto = req.body;
      const verifiedOtp = await this.userService.verifyOtp(otpDto);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.OTP_VERIFIED_SUCCESS,
        data: verifiedOtp,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';

      res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: errorMessage,
      });
    }
  };

  resendOtp = async (
    req: Request<{}, {}, ResendOtpDto>,
    res: Response<ApiResponse<null>>
  ): Promise<void> => {
    try {
      const dto: ResendOtpDto = req.body;
      await this.userService.resendOtp(dto);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.OTP_RESENT_SUCCESS,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';

      res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: errorMessage,
      });
    }
  };

  loginUser = async (
    req: Request<{}, {}, LoginDto>,
    res: Response<ApiResponse<LoginResponseDto>>
  ): Promise<void> => {
    try {
      const loginDto: LoginDto = req.body;
      const userLogin = await this.userService.loginUser(loginDto);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.LOGIN_SUCCESS,
        data: userLogin,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';

      res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: errorMessage,
      });
    }
  };

  forgotPassword = async (
    req: Request<{}, {}, ForgotPasswordDto>,
    res: Response<ApiResponse<null>>
  ): Promise<void> => {
    try {
      const dto: ForgotPasswordDto = req.body;
      await this.userService.forgotPassword(dto);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.RESET_OTP_SENT,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';

      res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: errorMessage,
      });
    }
  };

  resetPassword = async (
    req: Request<{}, {}, ResetPasswordDto>,
    res: Response<ApiResponse<null>>
  ): Promise<void> => {
    try {
      const dto: ResetPasswordDto = req.body;
      await this.userService.resetPassword(dto);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.PASSWORD_RESET_SUCCESS,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';

      res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: errorMessage,
      });
    }
  };
}