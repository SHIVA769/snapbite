import { Router } from 'express';
import { getUserById, updateUserRole } from '../controllers/user.controller';
import { verifyToken } from '../middlewares/auth.middleware';
import { allowRoles } from '../middlewares/role.middleware';

const router = Router();

router.get('/:id', verifyToken, getUserById);
router.put('/update-role', verifyToken, allowRoles('admin'), updateUserRole);

export default router;


