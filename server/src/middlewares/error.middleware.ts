import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '../types/user.types';
import { USER_MESSAGES } from '../constants/user.constants';
import { ApiResponse } from '../utils/ApiResponse';

interface CustomError extends Error {
  statusCode?: number;
  code?: number;
  keyValue?: Record<string, unknown>;
  errors?: Record<string, { message: string }>;
}

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // for seeing error in console
  console.error('[Error Middleware]:', err);

  const error = err as CustomError;

  // Mongoose Duplicate Key Error (E11000)
  if (error?.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0];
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
  if (error?.name === 'ValidationError' && error.errors) {
    const firstError = Object.values(error.errors)[0];
    ApiResponse.error(
      res,
      firstError?.message || USER_MESSAGES.INVALID_INPUT,
      HttpStatus.BAD_REQUEST
    );
    return;
  }

  // error coming from false objectId from mongoose
  if (error?.name === 'CastError') {
    ApiResponse.error(res, 'Invalid ID format', HttpStatus.BAD_REQUEST);
    return;
  }

  // other server errors
  const statusCode = error?.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;

  if (statusCode === HttpStatus.INTERNAL_SERVER_ERROR) {
    ApiResponse.exception(res, USER_MESSAGES.SERVER_ERROR);
    return;
  }

  ApiResponse.error(res, error?.message || USER_MESSAGES.INVALID_INPUT, statusCode);
};