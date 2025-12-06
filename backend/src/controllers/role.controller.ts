import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';

export const getRoles = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const roles = ['customer', 'creator', 'restaurant', 'delivery', 'admin'];
    res.json({
      success: true,
      roles,
    });
  } catch (error: any) {
    next(error);
  }
};


