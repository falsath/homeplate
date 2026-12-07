import bcrypt from "bcryptjs";
import jwt  from "jsonwebtoken";
import { IAdminRepository,AdminRepository } from "../repositories/admin.repository";
import { UserDocument } from "../models/user.model";
import { LoginDto,LoginResponseDto } from "../types/user.types";
import { USER_MESSAGES } from "../constants/user.constants";

export interface IAdminService{
    loginAdmin(dto:LoginDto):Promise<LoginResponseDto>;
    getAllCustomers():Promise<UserDocument[]>;
    getAllHomeCooks():Promise<UserDocument[]>;
}

export class AdminService implements IAdminService {
    private adminRepo: IAdminRepository;

    constructor(adminRepo:IAdminRepository=new AdminRepository()){
        this.adminRepo=adminRepo;
    }

    async loginAdmin(dto:LoginDto):Promise<LoginResponseDto>{
        const {email,password}=dto;
        const user=await this.adminRepo.findByEmail(email)

        if(!user){
            throw new Error(USER_MESSAGES.USER_NOT_FOUND);
        }

        if(user.role!=='admin'){
            throw new Error(USER_MESSAGES.ADMIN_FORBIDDEN);
        }

        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            throw new Error(USER_MESSAGES.INVALID_CREDENTIALS);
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

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      jwtToken: token,
    };
  
    }

    async getAllCustomers(): Promise<UserDocument[]> {
        return await this.adminRepo.findAllCustomers();
    }

    async getAllHomeCooks(): Promise<UserDocument[]> {
        return await this.adminRepo.findAllHomeCooks();
    }
}





