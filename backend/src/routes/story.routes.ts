import { Router } from 'express';
import {
  createStory,
  getStories,
  getUserStories,
  viewStory,
  deleteStory,
} from '../controllers/story.controller';
import { verifyToken } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', verifyToken, createStory);
router.get('/', verifyToken, getStories);
router.get('/user/:userId', verifyToken, getUserStories);
router.post('/:storyId/view', verifyToken, viewStory);
router.delete('/:storyId', verifyToken, deleteStory);

export default router;

