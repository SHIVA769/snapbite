import { Router } from 'express';
import {
  createRecipe,
  getRecipes,
  getRecipeById,
  likeRecipe,
  updateRecipe,
  deleteRecipe,
} from '../controllers/recipe.controller';
import { verifyToken } from '../middlewares/auth.middleware';
import { allowRoles } from '../middlewares/role.middleware';

const router = Router();

router.post('/', verifyToken, allowRoles('creator', 'restaurant'), createRecipe);
router.get('/', verifyToken, getRecipes);
router.get('/:id', verifyToken, getRecipeById);
router.post('/:id/like', verifyToken, likeRecipe);
router.put('/:id', verifyToken, allowRoles('creator', 'restaurant'), updateRecipe);
router.delete('/:id', verifyToken, allowRoles('creator', 'restaurant'), deleteRecipe);

export default router;

