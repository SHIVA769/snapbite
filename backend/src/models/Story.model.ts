import mongoose, { Document, Schema } from 'mongoose';

export interface IStory extends Document {
  userId: mongoose.Types.ObjectId;
  imageUrl: string;
  videoUrl?: string;
  caption?: string;
  expiresAt: Date;
  views: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const StorySchema = new Schema<IStory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    videoUrl: {
      type: String,
    },
    caption: {
      type: String,
      maxlength: 200,
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    },
    views: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
StorySchema.index({ userId: 1, createdAt: -1 });
StorySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Story = mongoose.model<IStory>('Story', StorySchema);

export default Story;

