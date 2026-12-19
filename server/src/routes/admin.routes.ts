import { Router } from 'express';
import { AdminRepository } from '../repositories/admin.repository';
import { AdminService } from '../services/admin.service';
import { AdminController } from '../controllers/admin.controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth.middleware';

const router = Router();


const adminRepository = new AdminRepository();
const adminService = new AdminService(adminRepository);
const adminController = new AdminController(adminService);



router.post('/login', adminController.login);


router.get(
  '/users',
  authenticateToken,
  authorizeRoles('admin'),
  adminController.getUsers
);

router.get(
  '/home-cooks',
  authenticateToken,
  authorizeRoles('admin'),
  adminController.getHomeCooks
);

router.patch('/users/:id/block', authenticateToken,authorizeRoles('admin'),adminController.toggleUserBlock)


export default router;