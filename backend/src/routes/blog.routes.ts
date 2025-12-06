import { Router } from 'express';
import {
  createBlog,
  getBlogs,
  getBlogById,
  likeBlog,
  updateBlog,
  deleteBlog,
} from '../controllers/blog.controller';
import { verifyToken } from '../middlewares/auth.middleware';
import { allowRoles } from '../middlewares/role.middleware';

const router = Router();

router.post('/', verifyToken, allowRoles('creator', 'restaurant'), createBlog);
router.get('/', verifyToken, getBlogs);
router.get('/:id', verifyToken, getBlogById);
router.post('/:id/like', verifyToken, likeBlog);
router.put('/:id', verifyToken, allowRoles('creator', 'restaurant'), updateBlog);
router.delete('/:id', verifyToken, allowRoles('creator', 'restaurant'), deleteBlog);

export default router;

