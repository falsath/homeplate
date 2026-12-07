import {Request,Response,NextFunction} from 'express';
import  jwt from 'jsonwebtoken';
import { HttpStatus } from '../types/user.types';
import {USER_MESSAGES} from '../constants/user.constants'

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
            message:USER_MESSAGES.NO_TOKEN_PROVIDED,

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
            message:USER_MESSAGES.INVALID_TOKEN,
        });
        
    }

};


 export const authorizeRoles=(...allowedRoles:string[])=>{

        return (req:AuthenticatedRequest,res:Response,next:NextFunction):void=>{
            if(!req.user || !allowedRoles.includes(req.user.role)){
                res.status(HttpStatus.FORBIDDEN).json({
                    success:false,
                    message:USER_MESSAGES.FORBIDDEN_RESOURCE,

                })
                return;
            }
            next();
        };

    };