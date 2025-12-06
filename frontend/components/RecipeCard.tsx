'use client';

import React, { useState } from 'react';
import axiosClient from '@/lib/axiosClient';
import YouTubeEmbed from './YouTubeEmbed';

interface Recipe {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email?: string;
  };
  title: string;
  description: string;
  imageUrl: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  tags: string[];
  likes: string[];
  views: number;
  youtubeUrl?: string;
  createdAt: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  onLike?: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onLike }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(recipe.likes.length);
  const [showFull, setShowFull] = useState(false);

  const handleLike = async () => {
    try {
      const response = await axiosClient.post(`/recipes/${recipe._id}/like`);
      setIsLiked(response.data.isLiked);
      setLikesCount(response.data.likesCount);
      if (onLike) onLike();
    } catch (error) {
      console.error('Failed to like recipe:', error);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
      {/* Header */}
      <div className="flex items-center p-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-red-500 p-0.5">
          <div className="w-full h-full rounded-full bg-white p-0.5">
            <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-lg">👨‍🍳</span>
            </div>
          </div>
        </div>
        <div className="ml-3 flex-1">
          <p className="font-semibold text-sm">{recipe.userId.name}</p>
          <p className="text-xs text-gray-500">{recipe.category}</p>
        </div>
      </div>

      {/* Image */}
      <div className="relative w-full aspect-square">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Actions */}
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
          <span className="text-sm text-gray-500">{recipe.views} views</span>
        </div>

        {/* Title and Description */}
        <div>
          <h3 className="font-semibold mb-1">{recipe.title}</h3>
          <p className="text-sm text-gray-700 mb-2">{recipe.description}</p>

          {/* Recipe Info */}
          <div className="flex flex-wrap gap-2 mb-2 text-xs text-gray-600">
            <span>⏱️ {recipe.prepTime + recipe.cookTime} min</span>
            <span>•</span>
            <span>🍽️ {recipe.servings} servings</span>
            <span>•</span>
            <span className={`capitalize ${
              recipe.difficulty === 'easy' ? 'text-green-600' :
              recipe.difficulty === 'medium' ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {recipe.difficulty}
            </span>
          </div>

          {/* Tags */}
          {recipe.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {recipe.tags.slice(0, 3).map((tag, idx) => (
                <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* YouTube Video */}
          {recipe.youtubeUrl && (
            <div className="mt-3">
              <YouTubeEmbed url={recipe.youtubeUrl} />
            </div>
          )}

          {/* Ingredients & Instructions Toggle */}
          <button
            onClick={() => setShowFull(!showFull)}
            className="text-sm text-blue-600 mt-2"
          >
            {showFull ? 'Show less' : 'View recipe details'}
          </button>

          {showFull && (
            <div className="mt-3 space-y-3">
              <div>
                <h4 className="font-semibold text-sm mb-1">Ingredients:</h4>
                <ul className="text-sm text-gray-700 list-disc list-inside">
                  {recipe.ingredients.map((ing, idx) => (
                    <li key={idx}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">Instructions:</h4>
                <ol className="text-sm text-gray-700 list-decimal list-inside space-y-1">
                  {recipe.instructions.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;

