import { Response, NextFunction } from 'express';
import Story from '../models/Story.model';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createStory = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { imageUrl, videoUrl, caption } = req.body;

    if (!imageUrl && !videoUrl) {
      res.status(400).json({ message: 'Image or video URL is required' });
      return;
    }

    const story = new Story({
      userId: req.user!.id,
      imageUrl,
      videoUrl,
      caption,
    });

    await story.save();
    await story.populate('userId', 'name email');

    res.status(201).json({
      success: true,
      story,
    });
  } catch (error: any) {
    next(error);
  }
};

export const getStories = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stories = await Story.find({
      expiresAt: { $gt: new Date() },
    })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      stories,
    });
  } catch (error: any) {
    next(error);
  }
};

export const getUserStories = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { userId } = req.params;
    const stories = await Story.find({
      userId,
      expiresAt: { $gt: new Date() },
    })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      stories,
    });
  } catch (error: any) {
    next(error);
  }
};

export const viewStory = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { storyId } = req.params;
    const story = await Story.findById(storyId);

    if (!story) {
      res.status(404).json({ message: 'Story not found' });
      return;
    }

    if (!story.views.includes(req.user!.id as any)) {
      story.views.push(req.user!.id as any);
      await story.save();
    }

    res.json({
      success: true,
      story,
    });
  } catch (error: any) {
    next(error);
  }
};

export const deleteStory = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { storyId } = req.params;
    const story = await Story.findById(storyId);

    if (!story) {
      res.status(404).json({ message: 'Story not found' });
      return;
    }

    if (story.userId.toString() !== req.user!.id) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    await Story.findByIdAndDelete(storyId);

    res.json({
      success: true,
      message: 'Story deleted successfully',
    });
  } catch (error: any) {
    next(error);
  }
};

