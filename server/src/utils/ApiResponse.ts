
import { Response } from "express";
import { ApiResponse as IApiResponse,HttpStatus } from "../types/user.types";

export class ApiResponse{

    //success response
    static success<T>(
        res:Response<IApiResponse<T>>,
        message:string,
        data?:T,
        statusCode:number=HttpStatus.OK
    ):Response<IApiResponse<T>>{
            return res.status(statusCode).json({
                success:true,
                message,
                ...(data!==undefined && {data}),
            });
    }

    //client errors
    static error(
        res:Response,
        message:string,
        statusCode:number=HttpStatus.BAD_REQUEST
    ):Response{
        return res.status(statusCode).json({
            success:false,
            message,
        });
    }

    //server errors
    static exception(
        res:Response,
        message:string='Internal server error',
        statusCode:number=HttpStatus.INTERNAL_SERVER_ERROR

    ):Response{
        return res.status(statusCode).json({
            success:false,
            message
        })
    }
}