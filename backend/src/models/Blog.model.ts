import mongoose, { Document, Schema } from 'mongoose';

export interface IBlog extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  imageUrl?: string;
  category: string;
  tags: string[];
  likes: mongoose.Types.ObjectId[];
  views: number;
  youtubeUrl?: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
    },
    category: {
      type: String,
      required: true,
    },
    tags: [String],
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
    youtubeUrl: {
      type: String,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

BlogSchema.index({ userId: 1, createdAt: -1 });
BlogSchema.index({ category: 1 });
BlogSchema.index({ isPublished: 1 });

const Blog = mongoose.model<IBlog>('Blog', BlogSchema);

export default Blog;

