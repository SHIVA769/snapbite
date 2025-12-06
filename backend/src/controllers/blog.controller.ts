import { Response, NextFunction } from 'express';
import Blog from '../models/Blog.model';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createBlog = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const blogData = {
      ...req.body,
      userId: req.user!.id,
    };

    const blog = new Blog(blogData);
    await blog.save();
    await blog.populate('userId', 'name email');

    res.status(201).json({
      success: true,
      blog,
    });
  } catch (error: any) {
    next(error);
  }
};

export const getBlogs = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { category, userId, limit = 20, page = 1 } = req.query;
    const query: any = { isPublished: true };

    if (category) query.category = category;
    if (userId) query.userId = userId;

    const blogs = await Blog.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Blog.countDocuments(query);

    res.json({
      success: true,
      blogs,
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

export const getBlogById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id).populate('userId', 'name email');

    if (!blog) {
      res.status(404).json({ message: 'Blog not found' });
      return;
    }

    blog.views += 1;
    await blog.save();

    res.json({
      success: true,
      blog,
    });
  } catch (error: any) {
    next(error);
  }
};

export const likeBlog = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      res.status(404).json({ message: 'Blog not found' });
      return;
    }

    const userId = req.user!.id as any;
    const isLiked = blog.likes.includes(userId);

    if (isLiked) {
      blog.likes = blog.likes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      blog.likes.push(userId);
    }

    await blog.save();

    res.json({
      success: true,
      isLiked: !isLiked,
      likesCount: blog.likes.length,
    });
  } catch (error: any) {
    next(error);
  }
};

export const updateBlog = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      res.status(404).json({ message: 'Blog not found' });
      return;
    }

    if (blog.userId.toString() !== req.user!.id) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    Object.assign(blog, req.body);
    await blog.save();

    res.json({
      success: true,
      blog,
    });
  } catch (error: any) {
    next(error);
  }
};

export const deleteBlog = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      res.status(404).json({ message: 'Blog not found' });
      return;
    }

    if (blog.userId.toString() !== req.user!.id) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    await Blog.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Blog deleted successfully',
    });
  } catch (error: any) {
    next(error);
  }
};

