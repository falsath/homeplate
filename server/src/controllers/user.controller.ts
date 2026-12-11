import { Request, Response, NextFunction } from 'express';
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
 constructor(private readonly userService: IUserService) {}

  register = async (
    req: Request<{}, {}, RegisterUserDto>,
    res: Response<ApiResponse<RegisterUserResponseDto>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      
      const registeredUser = await this.userService.registerUser(req.body);

      res.status(HttpStatus.CREATED).json({
        success: true,
        message: USER_MESSAGES.REGISTER_SUCCESS,
        data: registeredUser,
      });
    } catch (error) {
      next(error);
    }
  };

  verifyOtp = async (
    req: Request<{}, {}, VerifyOtpDto>,
    res: Response<ApiResponse<VerifyOtpResponseDto>>,
    next: NextFunction
  ): Promise<void> => {
    try {
    
      const verifiedOtp = await this.userService.verifyOtp(req.body);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.OTP_VERIFIED_SUCCESS,
        data: verifiedOtp,
      });
    } catch (error) {
      next(error);
    }
  };

  resendOtp = async (
    req: Request<{}, {}, ResendOtpDto>,
    res: Response<ApiResponse<null>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      
      await this.userService.resendOtp(req.body);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.OTP_RESENT_SUCCESS,
      });
    } catch (error) {
      next(error);
    }
  };

  loginUser = async (
    req: Request<{}, {}, LoginDto>,
    res: Response<ApiResponse<LoginResponseDto>>,
    next: NextFunction
  ): Promise<void> => {
    try {
    
      const userLogin = await this.userService.loginUser(req.body);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.LOGIN_SUCCESS,
        data: userLogin,
      });
    } catch (error) {
      next(error);
    }
  };

  forgotPassword = async (
    req: Request<{}, {}, ForgotPasswordDto>,
    res: Response<ApiResponse<null>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      
      await this.userService.forgotPassword(req.body);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.RESET_OTP_SENT,
      });
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (
    req: Request<{}, {}, ResetPasswordDto>,
    res: Response<ApiResponse<null>>,
    next: NextFunction
  ): Promise<void> => {
    try {
     
      await this.userService.resetPassword(req.body);

      res.status(HttpStatus.OK).json({
        success: true,
        message: USER_MESSAGES.PASSWORD_RESET_SUCCESS,
      });
    } catch (error) {
      next(error);
    }
  };
}