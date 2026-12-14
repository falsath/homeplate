import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { HttpStatus } from '../types/user.types';
import { USER_MESSAGES } from '../constants/user.constants';
import { ApiResponse } from '../utils/ApiResponse';

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    ApiResponse.error(res, USER_MESSAGES.NO_TOKEN_PROVIDED, HttpStatus.UNAUTHORIZED);
    return;
  }

  try {
    const jwtSecretKey = process.env.JWT_SECRET || 'your_fallback_secret_key';
    const decoded = jwt.verify(token, jwtSecretKey) as {
      userId: string;
      role: string;
    };
    req.user = decoded;
    next();
  } catch (_error) {
    ApiResponse.error(res, USER_MESSAGES.INVALID_TOKEN, HttpStatus.FORBIDDEN);
  }
};

export const authorizeRoles = (...allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      ApiResponse.error(res, USER_MESSAGES.FORBIDDEN_RESOURCE, HttpStatus.FORBIDDEN);
      return;
    }
    next();
  };
};