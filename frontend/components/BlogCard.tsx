'use client';

import React, { useState } from 'react';
import axiosClient from '@/lib/axiosClient';
import YouTubeEmbed from './YouTubeEmbed';

interface Blog {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email?: string;
  };
  title: string;
  content: string;
  imageUrl?: string;
  category: string;
  tags: string[];
  likes: string[];
  views: number;
  youtubeUrl?: string;
  createdAt: string;
}

interface BlogCardProps {
  blog: Blog;
  onLike?: () => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog, onLike }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(blog.likes.length);
  const [showFull, setShowFull] = useState(false);

  const handleLike = async () => {
    try {
      const response = await axiosClient.post(`/blogs/${blog._id}/like`);
      setIsLiked(response.data.isLiked);
      setLikesCount(response.data.likesCount);
      if (onLike) onLike();
    } catch (error) {
      console.error('Failed to like blog:', error);
    }
  };

  const truncatedContent = blog.content.length > 200 
    ? blog.content.substring(0, 200) + '...' 
    : blog.content;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
      {/* Header */}
      <div className="flex items-center p-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 p-0.5">
          <div className="w-full h-full rounded-full bg-white p-0.5">
            <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-lg">✍️</span>
            </div>
          </div>
        </div>
        <div className="ml-3 flex-1">
          <p className="font-semibold text-sm">{blog.userId.name}</p>
          <p className="text-xs text-gray-500">{blog.category}</p>
        </div>
      </div>

      {/* Image */}
      {blog.imageUrl && (
        <div className="relative w-full aspect-video">
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center space-x-4 mb-2">
          <button onClick={handleLike} className="focus:outline-none">
            {isLiked ? (
              <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            )}
          </button>
          <span className="text-sm font-semibold">{likesCount} likes</span>
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-gray-500">{blog.views} views</span>
        </div>

        <h3 className="font-semibold text-lg mb-2">{blog.title}</h3>
        <div className="text-sm text-gray-700">
          {showFull ? (
            <div>
              <p className="whitespace-pre-line mb-3">{blog.content}</p>
              <button
                onClick={() => setShowFull(false)}
                className="text-blue-600"
              >
                Show less
              </button>
            </div>
          ) : (
            <div>
              <p className="mb-2">{truncatedContent}</p>
              {blog.content.length > 200 && (
                <button
                  onClick={() => setShowFull(true)}
                  className="text-blue-600"
                >
                  Read more
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tags */}
        {blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {blog.tags.map((tag, idx) => (
              <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* YouTube Video */}
        {blog.youtubeUrl && (
          <div className="mt-3">
            <YouTubeEmbed url={blog.youtubeUrl} />
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCard;

