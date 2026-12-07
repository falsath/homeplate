
import { Request,Response,NextFunction } from "express";
import { IAdminService,AdminService } from "../services/admin.service";
import { HttpStatus,LoginDto,LoginResponseDto,ApiResponse } from "../types/user.types";
import { USER_MESSAGES } from "../constants/user.constants";
import { UserDocument } from './../models/user.model';

export class AdminController{
    private adminService:IAdminService;
    constructor(adminService:IAdminService=new AdminService()){
        this.adminService=adminService;
    }

    login=async(req:Request<{},{},LoginDto>,res:Response<ApiResponse<LoginResponseDto>>,next:NextFunction):Promise<void>=>{
        try {
            const result=await this.adminService.loginAdmin(req.body);
            res.status(HttpStatus.OK).json({
                success:true,
                message:USER_MESSAGES.ADMIN_LOGIN_SUCCESS,
                data:result,
            })
            
        } catch (error) {
            next(error);
            
        }

    }

    getUsers=async(_req:Request,res:Response<ApiResponse<UserDocument[]>>,next:NextFunction):Promise<void>=>{
        try {
            const users=await this.adminService.getAllCustomers();
            res.status(HttpStatus.OK).json({
                success:true,
                message:USER_MESSAGES.USERS_FETCH_SUCCESS,
                data:users,
            })
            
        } catch (error) {
           next(error) 
        }
        
    }

    getHomeCooks=async (_req:Request,res:Response<ApiResponse<UserDocument[]>>,next:NextFunction):Promise<void>=>{
        try {
            const homeCooks = await this.adminService.getAllHomeCooks();
            res.status(HttpStatus.OK).json({
            success: true,
            message: USER_MESSAGES.COOKS_FETCH_SUCCESS,
            data: homeCooks,
      });

            
        } catch (error) {
           next(error); 
        }

    }
}