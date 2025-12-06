'use client';

import React, { useState, useEffect } from 'react';
import axiosClient from '@/lib/axiosClient';

interface Story {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email?: string;
  };
  imageUrl: string;
  videoUrl?: string;
  caption?: string;
  views: string[];
}

interface StoriesCarouselProps {
  userId?: string;
}

const StoriesCarousel: React.FC<StoriesCarouselProps> = ({ userId }) => {
  const [stories, setStories] = useState<Story[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const endpoint = userId ? `/stories/user/${userId}` : '/stories';
        const response = await axiosClient.get(endpoint);
        setStories(response.data.stories || []);
      } catch (error) {
        console.error('Failed to fetch stories:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStories();
  }, [userId]);

  if (isLoading) {
    return (
      <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-20 h-20 rounded-full bg-gray-200 animate-pulse" />
        ))}
      </div>
    );
  }

  if (stories.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
        {stories.map((story, index) => (
          <div
            key={story._id}
            className="flex-shrink-0 flex flex-col items-center cursor-pointer"
            onClick={() => setCurrentIndex(index)}
          >
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500 p-0.5">
              <div className="w-full h-full rounded-full bg-white p-0.5">
                <img
                  src={story.imageUrl}
                  alt={story.userId.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <p className="text-xs mt-1 text-gray-600 truncate max-w-[64px]">
              {story.userId.name}
            </p>
          </div>
        ))}
      </div>

      {/* Story Viewer Modal */}
      {currentIndex !== null && stories[currentIndex] && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
          onClick={() => setCurrentIndex(null)}
        >
          <div className="relative max-w-md w-full h-full flex items-center justify-center">
            <button
              onClick={() => setCurrentIndex(null)}
              className="absolute top-4 right-4 text-white text-2xl z-10 hover:text-gray-300"
            >
              ✕
            </button>
            <div className="relative w-full h-3/4">
              {stories[currentIndex].videoUrl ? (
                <video
                  src={stories[currentIndex].videoUrl}
                  className="w-full h-full object-contain"
                  autoPlay
                  controls
                />
              ) : (
                <img
                  src={stories[currentIndex].imageUrl}
                  alt={stories[currentIndex].caption || 'Story'}
                  className="w-full h-full object-contain"
                />
              )}
              {stories[currentIndex].caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white text-sm">{stories[currentIndex].caption}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoriesCarousel;

