import { Request,Response,NextFunction } from "express";
import { IAdminService } from "../interfaces/admin.service.interface";
import { LoginDto,LoginResponseDto,ApiResponse as IApiResponse, UserResponseDto, HttpStatus } from "../types/user.types";
import { USER_MESSAGES } from "../constants/user.constants";
import { ApiResponse } from "../utils/ApiResponse";
import { AppError } from "../utils/AppError";

export class AdminController{
    private adminService:IAdminService;
    constructor(adminService:IAdminService){
        this.adminService=adminService;
    }

    login=async(req:Request<{},{},LoginDto>,res:Response<IApiResponse<LoginResponseDto>>,next:NextFunction):Promise<void>=>{
        try {
            const result=await this.adminService.loginAdmin(req.body);
            ApiResponse.success(res,USER_MESSAGES.ADMIN_LOGIN_SUCCESS,result);
            
        } catch (error) {
            next(error);
            
        }

    }

    getUsers=async(_req:Request,res:Response<IApiResponse<UserResponseDto[]>>,next:NextFunction):Promise<void>=>{
        try {
            const users=await this.adminService.getAllCustomers();
            ApiResponse.success(res,USER_MESSAGES.USERS_FETCH_SUCCESS,users);
            
        } catch (error) {
           next(error) 
        }
        
    }

    getHomeCooks=async (_req:Request,res:Response<IApiResponse<UserResponseDto[]>>,next:NextFunction):Promise<void>=>{
        try {
            const homeCooks = await this.adminService.getAllHomeCooks();
            ApiResponse.success(res,USER_MESSAGES.COOKS_FETCH_SUCCESS,homeCooks)
        } catch (error) {
           next(error); 
        }

    }

    toggleUserBlock=async(
        req:Request<{id:string},{},{isBlocked:boolean}>,
        res:Response<IApiResponse<UserResponseDto>>,
        next:NextFunction
    ):Promise<void>=>{
        try{
            const {id}=req.params;
            const {isBlocked}=req.body;

            if(typeof isBlocked!=="boolean"){
                throw new AppError(USER_MESSAGES.INVALID_BLOCK_STATUS,HttpStatus.BAD_REQUEST);
            }

            const updatedUser=await this.adminService.toggleUserBlock(id,isBlocked);

            ApiResponse.success(
                res,
                isBlocked
                ?USER_MESSAGES.USER_BLOCKED_SUCCESS
                :USER_MESSAGES.USER_UNBLOCKED_SUCCESS,
                updatedUser
            );
        }catch (error){
            next(error)
        }

    }
}