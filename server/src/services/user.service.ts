import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { USER_MESSAGES } from '../constants/user.constants';
import { UserMapper } from '../mappers/user.mapper';
import { AppError } from '../utils/AppError';
import { IUserRepository } from '../interfaces/user.repository.interface';
import {
  HttpStatus,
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

export class UserService implements IUserService {
  private userRepo:IUserRepository;
  constructor(userRepo: IUserRepository){
    this.userRepo=userRepo
  }

  private generateOtp(): { otpCode: string; expireAt: Date } {
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expireAt = new Date(Date.now() + 5 * 60 * 1000);
    return { otpCode, expireAt };
  }

  async registerUser(dto: RegisterUserDto): Promise<RegisterUserResponseDto> {
    const { name, email, password, phone, role } = dto;

    const userExist = await this.userRepo.findUserByEmail(email);
    if (userExist) {
      throw new AppError(USER_MESSAGES.EMAIL_ALREADY_EXISTS, HttpStatus.CONFLICT);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const { otpCode, expireAt } = this.generateOtp();

    console.log(`otp code is: ${otpCode}`);

    const newUser = await this.userRepo.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: role || 'customer',
      isVerified: false,
      otp: {
        code: otpCode,
        expiresAt: expireAt,
      },
    });

    return UserMapper.toRegisterResponse(newUser);
  }

  async verifyOtp(dto: VerifyOtpDto): Promise<VerifyOtpResponseDto> {
    const { email, otp } = dto;

    const user = await this.userRepo.findUserByEmail(email);
    if (!user) {
      throw new AppError(USER_MESSAGES.USER_NOT_FOUND, HttpStatus.NOT_FOUND);
    }

    if (user.isVerified) {
      throw new AppError(USER_MESSAGES.USER_ALREADY_VERIFIED, HttpStatus.BAD_REQUEST);
    }

    if (!user.otp || !user.otp.code || !user.otp.expiresAt) {
      throw new AppError(USER_MESSAGES.NO_OTP_FOUND, HttpStatus.BAD_REQUEST);
    }

    if (user.otp.code !== otp) {
      throw new AppError(USER_MESSAGES.INVALID_OTP, HttpStatus.BAD_REQUEST);
    }

    if (new Date() > new Date(user.otp.expiresAt)) {
      throw new AppError(USER_MESSAGES.OTP_EXPIRED, HttpStatus.BAD_REQUEST);
    }

    const userId = user._id.toString();
    const updatedUser = await this.userRepo.update(userId, {
      isVerified: true,
      otp: undefined,
    });

    if (!updatedUser) {
      throw new AppError(USER_MESSAGES.FAILED_VERIFICATION, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    return UserMapper.toVerifyOtpResponse(updatedUser);
  }

  async resendOtp(dto: ResendOtpDto): Promise<void> {
    const { email } = dto;
    const user = await this.userRepo.findUserByEmail(email);

    if (!user) {
      throw new AppError(USER_MESSAGES.USER_NOT_FOUND, HttpStatus.NOT_FOUND);
    }

    if (user.isVerified) {
      throw new AppError(USER_MESSAGES.USER_ALREADY_VERIFIED, HttpStatus.BAD_REQUEST);
    }

    const { otpCode, expireAt } = this.generateOtp();
    console.log(`New OTP code is: ${otpCode}`);

    const userId = user._id.toString();
    await this.userRepo.update(userId, {
      otp: {
        code: otpCode,
        expiresAt: expireAt,
      },
    });
  }

  async loginUser(dto: LoginDto): Promise<LoginResponseDto> {
    const { email, password } = dto;
    const user = await this.userRepo.findUserByEmail(email);

    if (!user) {
      throw new AppError(USER_MESSAGES.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
    }

    if (!user.password) {
      throw new AppError(USER_MESSAGES.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      throw new AppError(USER_MESSAGES.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
    }

    if (!user.isVerified) {
      throw new AppError(USER_MESSAGES.ACCOUNT_NOT_VERIFIED, HttpStatus.FORBIDDEN);
    }

    const userId = user._id.toString();
    const jwtSecretKey = process.env.JWT_SECRET || 'your_fallback_secret_key';
    const token = jwt.sign(
      {
        userId,
        role: user.role,
      },
      jwtSecretKey,
      { expiresIn: '7d' }
    );

    return UserMapper.toLoginResponse(user, token);
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<void> {
    const { email } = dto;
    const user = await this.userRepo.findUserByEmail(email);
    if (!user) {
      throw new AppError(USER_MESSAGES.EMAIL_NOT_EXIST, HttpStatus.NOT_FOUND);
    }

    const { otpCode, expireAt } = this.generateOtp();
    console.log('password reset OTP is:', otpCode);

    const userId = user._id.toString();
    await this.userRepo.update(userId, {
      otp: {
        code: otpCode,
        expiresAt: expireAt,
      },
    });
  }

  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    const { email, otp, newPassword } = dto;
    const user = await this.userRepo.findUserByEmail(email);

    if (!user) {
      throw new AppError(USER_MESSAGES.USER_NOT_FOUND, HttpStatus.NOT_FOUND);
    }

    if (!user.otp || !user.otp.code || !user.otp.expiresAt) {
      throw new AppError(USER_MESSAGES.NO_OTP_FOUND, HttpStatus.BAD_REQUEST);
    }

    if (user.otp.code !== otp) {
      throw new AppError(USER_MESSAGES.INVALID_OTP, HttpStatus.BAD_REQUEST);
    }

    if (new Date() > new Date(user.otp.expiresAt)) {
      throw new AppError(USER_MESSAGES.OTP_EXPIRED, HttpStatus.BAD_REQUEST);
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const userId = user._id.toString();
    await this.userRepo.update(userId, {
      password: hashedPassword,
      otp: undefined,
    });
  }
}