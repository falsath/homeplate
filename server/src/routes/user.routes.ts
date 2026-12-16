import {Router} from 'express';
import { UserRepository } from '../repositories/user.repository';
import {UserService} from '../services/user.service'
import {UserController} from '../controllers/user.controller'
import { validateRegisterInput } from '../middlewares/validation.middleware';
const router=Router();

const userRepository=new UserRepository();
const userService=new UserService(userRepository)
const userController=new UserController(userService);

router.post('/register',validateRegisterInput,userController.register)
router.post('/verify-otp',userController.verifyOtp);
router.post('/resend-otp',userController.resendOtp);
router.post('/login',userController.loginUser)
router.post('/forgot-password', userController.forgotPassword);
router.post('/reset-password', userController.resetPassword);


export default router