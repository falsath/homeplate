import { Request, Response, NextFunction } from 'express';
import { IUserService } from '../interfaces/user.service.interface';
import { USER_MESSAGES } from '../constants/user.constants';
import { ApiResponse } from '../utils/ApiResponse';
import {
  RegisterUserDto,
  RegisterUserResponseDto,
  ApiResponse as IApiResponse,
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
    res: Response<IApiResponse<RegisterUserResponseDto>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const registeredUser = await this.userService.registerUser(req.body);
      ApiResponse.success(
        res,
        USER_MESSAGES.REGISTER_SUCCESS,
        registeredUser,
        HttpStatus.CREATED
      );
    } catch (error) {
      next(error);
    }
  };

  verifyOtp = async (
    req: Request<{}, {}, VerifyOtpDto>,
    res: Response<IApiResponse<VerifyOtpResponseDto>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const verifiedOtp = await this.userService.verifyOtp(req.body);
      ApiResponse.success(res, USER_MESSAGES.OTP_VERIFIED_SUCCESS, verifiedOtp);
    } catch (error) {
      next(error);
    }
  };

  resendOtp = async (
    req: Request<{}, {}, ResendOtpDto>,
    res: Response<IApiResponse<null>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      await this.userService.resendOtp(req.body);
      ApiResponse.success(res, USER_MESSAGES.OTP_RESENT_SUCCESS);
    } catch (error) {
      next(error);
    }
  };

  loginUser = async (
    req: Request<{}, {}, LoginDto>,
    res: Response<IApiResponse<LoginResponseDto>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const userLogin = await this.userService.loginUser(req.body);
      ApiResponse.success(res, USER_MESSAGES.LOGIN_SUCCESS, userLogin);
    } catch (error) {
      next(error);
    }
  };

  forgotPassword = async (
    req: Request<{}, {}, ForgotPasswordDto>,
    res: Response<IApiResponse<null>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      await this.userService.forgotPassword(req.body);
      ApiResponse.success(res, USER_MESSAGES.RESET_OTP_SENT);
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (
    req: Request<{}, {}, ResetPasswordDto>,
    res: Response<IApiResponse<null>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      await this.userService.resetPassword(req.body);
      ApiResponse.success(res, USER_MESSAGES.PASSWORD_RESET_SUCCESS);
    } catch (error) {
      next(error);
    }
  };
}