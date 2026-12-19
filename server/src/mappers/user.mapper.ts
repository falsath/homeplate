import { UserDocument } from "../models/user.model";
import { LoginResponseDto, RegisterUserResponseDto, UserInterface, UserResponseDto, VerifyOtpResponseDto } from "../types/user.types";

export class UserMapper{
    static toRegisterResponse(user:UserInterface):RegisterUserResponseDto{
        return {
            id:(user.id || (user as any)._id).toString(),
            name:user.name,
            email:user.email,
        };

    }
    static  toVerifyOtpResponse(user:UserInterface):VerifyOtpResponseDto{
        return {
            id:(user.id||(user as any)._id).toString(),
            email:user.email,
            isVerified:user.isVerified,
        };
    }

    static toLoginResponse(user:UserInterface,jwtToken:string):LoginResponseDto{
        return {
            id:(user.id || (user as any)._id).toString(),
            name:user.name,
            email:user.email,
            role:user.role,
            jwtToken,


        };
    }

    static toUserResponse(user:UserDocument):UserResponseDto{

        return {
            id:user._id.toString(),
            name:user.name,
            email:user.email,
            phone:user.phone,
            role:user.role,
            isVerified:user.isVerified,
            isBlocked:user.isBlocked ??false,
            cookStatus:user.cookStatus,
            createdAt: user.createdAt,

        };
    }

    static toUserListResponse(users:UserDocument[]):UserResponseDto[]{
        return users.map((user)=>this.toUserResponse(user))
    } 


}