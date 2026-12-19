import { IAdminRepository } from './../interfaces/admin.repository.interface';
import { IAdminService } from '../interfaces/admin.service.interface';
import bcrypt from "bcryptjs";
import jwt  from "jsonwebtoken";
import { HttpStatus, LoginDto,LoginResponseDto, UserResponseDto } from "../types/user.types";
import { USER_MESSAGES } from "../constants/user.constants";
import { UserMapper } from "../mappers/user.mapper";
import { AppError } from "../utils/AppError";


export class AdminService implements IAdminService {
    private adminRepo: IAdminRepository;
    //constructor(private readonly adminRepo:IAdminRepository) {}
    //...or................
    constructor(adminRepo:IAdminRepository){
        this.adminRepo=adminRepo;
    }

    async loginAdmin(dto:LoginDto):Promise<LoginResponseDto>{
        const {email,password}=dto;
        const user=await this.adminRepo.findByEmail(email)

        if(!user){
            throw new AppError(USER_MESSAGES.USER_NOT_FOUND,HttpStatus.NOT_FOUND);
        }

        if(user.role!=='admin'){
            throw new AppError(USER_MESSAGES.ADMIN_FORBIDDEN,HttpStatus.FORBIDDEN);
        }

        if (!user.password) {
            throw new AppError(USER_MESSAGES.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
        }

        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
           throw new AppError(USER_MESSAGES.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
        }


        const jwtSecretKey = process.env.JWT_SECRET || 'your_fallback_secret_key';
    const token = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role,
      },
      jwtSecretKey,
      { expiresIn: '1d' }
    );

    return UserMapper.toLoginResponse(user,token)

  
    }

    async getAllCustomers(): Promise<UserResponseDto[]> {

        const customers= await this.adminRepo.findAllCustomers();
        return UserMapper.toUserListResponse(customers);
    }

    async getAllHomeCooks(): Promise<UserResponseDto[]> {
        const homeCooks= await this.adminRepo.findAllHomeCooks();
        return UserMapper.toUserListResponse(homeCooks);
    }

    async toggleUserBlock(userId: string, isBlocked: boolean): Promise<UserResponseDto> {
        const user=await this.adminRepo.updateBlockStatus(userId,isBlocked);

        if(!user){
            throw new AppError(USER_MESSAGES.ADMIN_FORBIDDEN,HttpStatus.NOT_FOUND);

        }

        if(user.role==='admin'){
            throw new AppError(USER_MESSAGES.ADMIN_FORBIDDEN,HttpStatus.FORBIDDEN);
        }

        return UserMapper.toUserResponse(user)
        
    }
}





