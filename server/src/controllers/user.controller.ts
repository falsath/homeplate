
import {Request,Response} from 'express'
import {IUserService} from '../services/user.service'
import { RegisterUserDto,RegisterUserResponseDto,ApiResponse,HttpStatus, VerifyOtpDto,VerifyOtpResponseDto, LoginResponseDto, LoginDto, ForgotPasswordDto, ResetPasswordDto  } from '../types/user.types';



export class UserController{
    private userService:IUserService;

    constructor(userService:IUserService){
        this.userService= userService;
    }

    register=async (req:Request<{},{},RegisterUserDto>,res:Response<ApiResponse<RegisterUserResponseDto>>):Promise<void>=>{

        try{
            const userData:RegisterUserDto=req.body
            const registeredUser=await this.userService.registerUser(userData);

            res.status(HttpStatus.CREATED).json({
                success:true,
                message:"Registration is successful,please verify the otp sent to your email",
                data: registeredUser,               
                
            });

        }catch(error:unknown){

            const errorMessage=error instanceof Error?error.message:"An unexpected error occured"

                res.status(HttpStatus.BAD_REQUEST).json({
                success:false,
                message:errorMessage,
            })
            
        }

    }

    verifyOtp=async (req:Request<{},{},VerifyOtpDto>,res:Response<ApiResponse<VerifyOtpResponseDto>>):Promise<void>=>{
        try {
            const otp:VerifyOtpDto=req.body;
            const verifiedOtp=await this.userService.verifyOtp(otp)

            res.status(HttpStatus.OK).json({
                success:true,
                message:"OTP verification is scuccessful",
                data: verifiedOtp,               
                
            });

            
        } catch (error:unknown) {
            const errorMessage=error instanceof Error?error.message:"An unexpected error occured"

            res.status(HttpStatus.BAD_REQUEST).json({
                success:false,
                message:errorMessage,

            })
            
        }
    }


    loginUser=async (req:Request<{},{},LoginDto>,res:Response<ApiResponse<LoginResponseDto>>):Promise<void>=>{
        try {
            const login:LoginDto=req.body;
            const userLogin=await this.userService.loginUser(login)

            res.status(HttpStatus.OK).json({
                success:true,
                message:"User successfully logined",
                data:userLogin

            })
        } catch (error:unknown) {
            const errorMessage=error instanceof Error?error.message:"An unexpected error occured"

            res.status(HttpStatus.UNAUTHORIZED).json({
                success:false,
                message:errorMessage,

            })
            
        }

    }

    forgotPassword=async (req:Request<{},{},ForgotPasswordDto>,res:Response<ApiResponse<null>>):Promise<void>=>{
        try {
            const dto:ForgotPasswordDto=req.body;
            await this.userService.forgotPassword(dto);

            res.status(HttpStatus.OK).json({
                success:true,
                message:"Password reset otp has been sent to email",

            })
            
        } catch (error:unknown) {
            const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";
        res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: errorMessage,
      });
            
        }

    }


    resetPassword=async(req:Request<{},{},ResetPasswordDto>,res:Response<ApiResponse<null>>):Promise<void>=>{
        try {
            const dto:ResetPasswordDto=req.body;
            await this.userService.resetPassword(dto)

            res.status(HttpStatus.OK).json({
            success: true,
            message: "Password has been reset successfully. Please login with your new password.",
        });
            
        } catch (error:unknown) {
            const errorMessage =
            error instanceof Error ? error.message : "An unexpected error occurred";
            res.status(HttpStatus.BAD_REQUEST).json({
            success: false,
            message: errorMessage,
      });
            
        }
    }
    
    

}