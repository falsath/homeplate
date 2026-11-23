
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {IUserRepository} from '../repositories/user.repository';
import {RegisterUserDto,RegisterUserResponseDto, VerifyOtpDto, VerifyOtpResponseDto,LoginDto,LoginResponseDto,ForgotPasswordDto,ResetPasswordDto} from '../types/user.types'

export interface IUserService{
   
    registerUser(dto:RegisterUserDto):Promise<RegisterUserResponseDto>;
    verifyOtp(dto:VerifyOtpDto):Promise<VerifyOtpResponseDto>;
    loginUser(dto:LoginDto):Promise<LoginResponseDto>
    forgotPassword(dto:ForgotPasswordDto):Promise<void>
    resetPassword(dto:ResetPasswordDto):Promise<void>

}    

export class UserService implements IUserService {

    private userRepo:IUserRepository;

    constructor(userRepo:IUserRepository){
        this.userRepo=userRepo
    }  
    
    
    async registerUser(dto:RegisterUserDto):Promise<RegisterUserResponseDto>{
        const {name,email,password,phone,role}=dto;

        const  userExist=await this.userRepo.findUserByEmail(email)
        if(userExist){
            throw new Error("This email is already registered")
        }

        const hashedPassword=await bcrypt.hash(password,10);

        const otpCode=Math.floor(100000+Math.random()*900000).toString()
        const expireAt=new Date(Date.now()+5*60*1000);

        console.log(`otp code is: ${otpCode}`)

        const newUser=await this.userRepo.create({
            name,
            email,
            phone,
            password:hashedPassword,
            role:role||"customer",
            isVerified:false,
            otp:{
                code:otpCode,
                expiresAt:expireAt,
            },
        })

    return {
        id:newUser._id.toString(),
        name:newUser.name,
        email:newUser.email,
    };

    }


    async verifyOtp(dto:VerifyOtpDto):Promise<VerifyOtpResponseDto>{
        const {email,otp}=dto;

        const user=await this.userRepo.findUserByEmail(email);
        
        if(!user){
            throw new Error("User not found");
        }

        if(user.isVerified){
            throw new Error("User is already verified")

        }

        if(!user.otp || !user.otp.code || !user.otp.expiresAt){
            throw new Error("No OTP found ,please request a new OTP");
        }

        if(user.otp.code!==otp){
            throw new Error("Invalid OTP code");
        }

        if(new Date()>new Date(user.otp.expiresAt)){
            throw new Error("OTP has expired,please request a new one");

        }

        const updatedUser=await this.userRepo.update(user._id.toString(),{
            isVerified:true,
            otp:undefined,

        })

        if(!updatedUser){
            throw new Error("Failed to update user verification status")
        }

        return {
          id:updatedUser._id.toString(),
          email:updatedUser.email,
          isVerified:updatedUser.isVerified,
        };
    }


    async loginUser(dto:LoginDto):Promise<LoginResponseDto>{
        const {email,password}=dto;
        const user=await this.userRepo.findUserByEmail(email)

        if(!user){
            throw new Error("Email and password is incorrect")
        }

        const passwordValid=await bcrypt.compare(password,user.password);
        if(!passwordValid){
            throw new Error("Invalid password");
        }

        if(!user.isVerified){
            throw new Error("Account is not verified,please verify the OTP first");

        }

        const jwtSecretKey=process.env.JWT_SECRET||'your_fallback_secret_key';
        const token=jwt.sign(
            {
                userId:user._id.toString(),
                role:user.role,
            },
            jwtSecretKey,
            {expiresIn:'7d'}
            
        )


        return {
            id:user._id.toString(),
            name:user.name,
            email:user.email,
            role:user.role,
            jwtToken:token,
        }

    }

    async forgotPassword(dto:ForgotPasswordDto):Promise<void>{
    const {email}=dto;
    const user=await this.userRepo.findUserByEmail(email);
    if(!user){
        throw new Error("User with  this email is not existing");
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expireAt = new Date(Date.now() + 5 * 60 * 1000);

    console.log("password is reseted and OTP is:",otpCode )

    await this.userRepo.update(user._id.toString(),{
        otp:{
            code:otpCode,
            expiresAt:expireAt,
        },
    });

    }

    async resetPassword(dto:ResetPasswordDto):Promise<void>{
        const {email,otp,newPassword}=dto;
        const user=await this.userRepo.findUserByEmail(email);

        if(!user){
            throw new Error("User not found");
        }

        if(!user.otp || !user.otp.code || !user.otp.expiresAt){
            throw new Error("No reset OTP found.Please request a new one");
        }

        if(user.otp.code !==otp){
            throw new Error("OTP has expired .Please set a new one")
        }
        const hashedPassword=await bcrypt.hash(newPassword,10);

        await this.userRepo.update(user._id.toString(),{
            password:hashedPassword,
            otp:undefined,
        });

    }
}

