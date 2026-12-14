import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '../types/user.types';
import { USER_MESSAGES } from '../constants/user.constants';
import { ApiResponse } from '../utils/ApiResponse';

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  //for seeing error in console
  console.error('[Error Middleware]:', err);

  //  Mongoose Duplicate Key Error (E11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];
    const message =
      field === 'email'
        ? USER_MESSAGES.EMAIL_ALREADY_EXISTS
        : field === 'phone'
        ? USER_MESSAGES.PHONE_ALREADY_EXISTS
        : `${field} already exists`;

    ApiResponse.error(res, message, HttpStatus.CONFLICT || 409);
    return;
  }

  // Mongoose Validation Error 
  if (err.name === 'ValidationError') {
    const firstError = Object.values(err.errors)[0] as { message: string };
    ApiResponse.error(
      res,
      firstError?.message || USER_MESSAGES.INVALID_INPUT,
      HttpStatus.BAD_REQUEST
    );
    return;
  }

  // error coming from  false objectId from mongoose
  if (err.name === 'CastError') {
    ApiResponse.error(res, 'Invalid ID format', HttpStatus.BAD_REQUEST);
    return;
  }

  //other server errors
  const statusCode = err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;

  if (statusCode === HttpStatus.INTERNAL_SERVER_ERROR) {
    ApiResponse.exception(res, USER_MESSAGES.SERVER_ERROR);
    return;
  }

  ApiResponse.error(res, err.message || USER_MESSAGES.INVALID_INPUT, statusCode);
};