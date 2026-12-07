import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '../types/user.types';
import { USER_MESSAGES } from '../constants/user.constants';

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

    res.status(HttpStatus.CONFLICT || 409).json({
      success: false,
      message,
    });
    return;
  }

  // Mongoose Validation Error 
  if (err.name === 'ValidationError') {
    const firstError = Object.values(err.errors)[0] as { message: string };
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      message: firstError?.message || USER_MESSAGES.INVALID_INPUT,
    });
    return;
  }

  // error coming from  false objectId from mongoose
  if (err.name === 'CastError') {
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      message: 'Invalid ID format',
    });
    return;
  }

  //other server errors
  const statusCode = err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;
  const clientMessage =
    statusCode === HttpStatus.INTERNAL_SERVER_ERROR
      ? USER_MESSAGES.SERVER_ERROR
      : err.message || USER_MESSAGES.SERVER_ERROR;

  res.status(statusCode).json({
    success: false,
    message: clientMessage,
  });
};