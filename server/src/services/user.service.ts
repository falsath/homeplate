
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {IUserRepository} from '../repositories/user.repository';
import { USER_MESSAGES } from '../constants/user.constants';
import {RegisterUserDto,RegisterUserResponseDto, VerifyOtpDto, VerifyOtpResponseDto,LoginDto,LoginResponseDto,ForgotPasswordDto,ResetPasswordDto,ResendOtpDto} from '../types/user.types'

export interface IUserService{
   
    registerUser(dto:RegisterUserDto):Promise<RegisterUserResponseDto>;
    verifyOtp(dto:VerifyOtpDto):Promise<VerifyOtpResponseDto>;
    resendOtp(dto: ResendOtpDto): Promise<void>;
    loginUser(dto:LoginDto):Promise<LoginResponseDto>
    forgotPassword(dto:ForgotPasswordDto):Promise<void>
    resetPassword(dto:ResetPasswordDto):Promise<void>

}    

export class UserService implements IUserService {

    private userRepo:IUserRepository;

    constructor(userRepo:IUserRepository){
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
      throw new Error(USER_MESSAGES.EMAIL_ALREADY_EXISTS);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const { otpCode, expireAt } = this.generateOtp();

    console.log(`otp code is: ${otpCode}`);

    const newUser = await this.userRepo.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: role || "customer",
      isVerified: false,
      otp: {
        code: otpCode,
        expiresAt: expireAt,
      },
    });

    return {
      id: newUser._id.toString(),
      name: newUser.name,
      email: newUser.email,
    };
  }

  async verifyOtp(dto: VerifyOtpDto): Promise<VerifyOtpResponseDto> {
    const { email, otp } = dto;

    const user = await this.userRepo.findUserByEmail(email);
    if (!user) {
      throw new Error(USER_MESSAGES.USER_NOT_FOUND);
    }

    if (user.isVerified) {
      throw new Error(USER_MESSAGES.USER_ALREADY_VERIFIED);
    }

    if (!user.otp || !user.otp.code || !user.otp.expiresAt) {
      throw new Error(USER_MESSAGES.NO_OTP_FOUND);
    }

    if (user.otp.code !== otp) {
      throw new Error(USER_MESSAGES.INVALID_OTP);
    }

    if (new Date() > new Date(user.otp.expiresAt)) {
      throw new Error(USER_MESSAGES.OTP_EXPIRED);
    }

    const updatedUser = await this.userRepo.update(user._id.toString(), {
      isVerified: true,
      otp: undefined,
    });

    if (!updatedUser) {
      throw new Error(USER_MESSAGES.FAILED_VERIFICATION);
    }

    return {
      id: updatedUser._id.toString(),
      email: updatedUser.email,
      isVerified: updatedUser.isVerified,
    };
  }

  async resendOtp(dto: ResendOtpDto): Promise<void> {
    const { email } = dto;
    const user = await this.userRepo.findUserByEmail(email);

    if (!user) {
      throw new Error(USER_MESSAGES.USER_NOT_FOUND);
    }

    if (user.isVerified) {
      throw new Error(USER_MESSAGES.USER_ALREADY_VERIFIED);
    }

    const { otpCode, expireAt } = this.generateOtp();
    console.log(`New OTP code is: ${otpCode}`);

    await this.userRepo.update(user._id.toString(), {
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
      throw new Error(USER_MESSAGES.INVALID_CREDENTIALS);
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      throw new Error(USER_MESSAGES.INVALID_CREDENTIALS);
    }

    if (!user.isVerified) {
      throw new Error(USER_MESSAGES.ACCOUNT_NOT_VERIFIED);
    }

    const jwtSecretKey = process.env.JWT_SECRET || 'your_fallback_secret_key';
    const token = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role,
      },
      jwtSecretKey,
      { expiresIn: '7d' }
    );

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      jwtToken: token,
    };
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<void> {
    const { email } = dto;
    const user = await this.userRepo.findUserByEmail(email);
    if (!user) {
      throw new Error(USER_MESSAGES.EMAIL_NOT_EXIST);
    }

    const { otpCode, expireAt } = this.generateOtp();
    console.log("password reset OTP is:", otpCode);

    await this.userRepo.update(user._id.toString(), {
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
      throw new Error(USER_MESSAGES.USER_NOT_FOUND);
    }

    if (!user.otp || !user.otp.code || !user.otp.expiresAt) {
      throw new Error(USER_MESSAGES.NO_OTP_FOUND);
    }

    if (user.otp.code !== otp) {
      throw new Error(USER_MESSAGES.INVALID_OTP);
    }

    if (new Date() > new Date(user.otp.expiresAt)) {
      throw new Error(USER_MESSAGES.OTP_EXPIRED);
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await this.userRepo.update(user._id.toString(), {
      password: hashedPassword,
      otp: undefined,
    });
  }
}