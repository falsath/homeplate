import {Request,Response,NextFunction} from 'express';
import  jwt from 'jsonwebtoken';
import { HttpStatus } from '../types/user.types';

export interface AuthenticatedRequest extends Request{
    user?: {
        userId:string;
        role:string;
    };
}

export const authenticateToken=(req:AuthenticatedRequest,res:Response,next:NextFunction):void=>{
    const authHeader=req.headers.authorization;
    const token=authHeader && authHeader.split(' ')[1];

    if(!token){
        res.status(HttpStatus.UNAUTHORIZED).json({
            success:false,
            message:"Access denied.No token provided",

        })
        return;
    }

    try {

        const jwtSecretKey=process.env.JWT_SECRET || "your_fallback_secret_key"
        const decoded=jwt.verify(token,jwtSecretKey) as {
            userId:string;
            role:string;
        }
        req.user=decoded
        next();

    } catch (error) {
        res.status(HttpStatus.FORBIDDEN).json({
            success:false,
            message:"Invalid or Expired token",
        });
        
    }

};


 export const authorizeRoles=(...allowedRoles:string[])=>{

        return (req:AuthenticatedRequest,res:Response,next:NextFunction):void=>{
            if(!req.user || !allowedRoles.includes(req.user.role)){
                res.status(HttpStatus.FORBIDDEN).json({
                    success:false,
                    message:"Access denied,You do not have permission to access this resource",

                })
                return;
            }
            next();
        };

    };