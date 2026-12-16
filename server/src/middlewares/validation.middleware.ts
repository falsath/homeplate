import { Request, Response, NextFunction } from 'express';
import { HttpStatus, RegisterUserDto } from '../types/user.types';
import { AppError } from '../utils/AppError';

export const validateRegisterInput = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const { name, email, password, phone, role } = req.body as RegisterUserDto;

  
  if (!name || typeof name !== 'string' || name.trim().length < 3) {
    return next(
      new AppError('Full name must be at least 3 characters long', HttpStatus.BAD_REQUEST)
    );
  }
  if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
    return next(
      new AppError('Name can only contain letters and spaces', HttpStatus.BAD_REQUEST)
    );
  }

 
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return next(
      new AppError('Please provide a valid email address', HttpStatus.BAD_REQUEST)
    );
  }

 
  if (!phone || typeof phone !== 'string' || !/^[6-9]\d{9}$/.test(phone.trim())) {
    return next(
      new AppError('Please provide a valid 10-digit mobile number', HttpStatus.BAD_REQUEST)
    );
  }

 
  if (!password || typeof password !== 'string' || password.length < 8) {
    return next(
      new AppError('Password must be at least 8 characters long', HttpStatus.BAD_REQUEST)
    );
  }
  if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    return next(
      new AppError(
        'Password must include uppercase, lowercase, and a number',
        HttpStatus.BAD_REQUEST
      )
    );
  }

  
  if (role && role !== 'customer' && role !== 'homeCook') {
    return next(
      new AppError('Invalid role selected', HttpStatus.BAD_REQUEST)
    );
  }

 
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.phone = phone.trim();

  next();
};