import { Response, NextFunction } from 'express';
import Recipe from '../models/Recipe.model';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createRecipe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const recipeData = {
      ...req.body,
      userId: req.user!.id,
    };

    const recipe = new Recipe(recipeData);
    await recipe.save();
    await recipe.populate('userId', 'name email');

    res.status(201).json({
      success: true,
      recipe,
    });
  } catch (error: any) {
    next(error);
  }
};

export const getRecipes = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { category, userId, limit = 20, page = 1 } = req.query;
    const query: any = {};

    if (category) query.category = category;
    if (userId) query.userId = userId;

    const recipes = await Recipe.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Recipe.countDocuments(query);

    res.json({
      success: true,
      recipes,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error: any) {
    next(error);
  }
};

export const getRecipeById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id).populate('userId', 'name email');

    if (!recipe) {
      res.status(404).json({ message: 'Recipe not found' });
      return;
    }

    recipe.views += 1;
    await recipe.save();

    res.json({
      success: true,
      recipe,
    });
  } catch (error: any) {
    next(error);
  }
};

export const likeRecipe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      res.status(404).json({ message: 'Recipe not found' });
      return;
    }

    const userId = req.user!.id as any;
    const isLiked = recipe.likes.includes(userId);

    if (isLiked) {
      recipe.likes = recipe.likes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      recipe.likes.push(userId);
    }

    await recipe.save();

    res.json({
      success: true,
      isLiked: !isLiked,
      likesCount: recipe.likes.length,
    });
  } catch (error: any) {
    next(error);
  }
};

export const updateRecipe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      res.status(404).json({ message: 'Recipe not found' });
      return;
    }

    if (recipe.userId.toString() !== req.user!.id) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    Object.assign(recipe, req.body);
    await recipe.save();

    res.json({
      success: true,
      recipe,
    });
  } catch (error: any) {
    next(error);
  }
};

export const deleteRecipe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      res.status(404).json({ message: 'Recipe not found' });
      return;
    }

    if (recipe.userId.toString() !== req.user!.id) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    await Recipe.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Recipe deleted successfully',
    });
  } catch (error: any) {
    next(error);
  }
};

