'use client';

import React, { useState, useEffect } from 'react';
import axiosClient from '@/lib/axiosClient';
import StoriesCarousel from './StoriesCarousel';
import RecipeCard from './RecipeCard';
import BlogCard from './BlogCard';

interface FeedProps {
  type?: 'all' | 'recipes' | 'blogs';
  userId?: string;
}

const Feed: React.FC<FeedProps> = ({ type = 'all', userId }) => {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'recipes' | 'blogs'>('recipes');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        if (type === 'all' || type === 'recipes') {
          const recipesRes = await axiosClient.get('/recipes', {
            params: userId ? { userId } : {},
          });
          setRecipes(recipesRes.data.recipes || []);
        }

        if (type === 'all' || type === 'blogs') {
          const blogsRes = await axiosClient.get('/blogs', {
            params: userId ? { userId } : {},
          });
          setBlogs(blogsRes.data.blogs || []);
        }
      } catch (error) {
        console.error('Failed to fetch feed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [type, userId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">Loading feed...</div>
      </div>
    );
  }

  const allItems = [
    ...recipes.map((r) => ({ type: 'recipe' as const, data: r, createdAt: r.createdAt })),
    ...blogs.map((b) => ({ type: 'blog' as const, data: b, createdAt: b.createdAt })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="max-w-2xl mx-auto">
      {/* Stories */}
      <StoriesCarousel userId={userId} />

      {/* Tabs for filtered view */}
      {type === 'all' && (
        <div className="flex border-b border-gray-200 mb-4">
          <button
            onClick={() => setActiveTab('recipes')}
            className={`flex-1 py-2 text-center font-medium ${
              activeTab === 'recipes'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600'
            }`}
          >
            Recipes ({recipes.length})
          </button>
          <button
            onClick={() => setActiveTab('blogs')}
            className={`flex-1 py-2 text-center font-medium ${
              activeTab === 'blogs'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600'
            }`}
          >
            Blogs ({blogs.length})
          </button>
        </div>
      )}

      {/* Feed Items */}
      <div>
        {type === 'all' ? (
          // Show all items sorted by date
          allItems.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No content available yet
            </div>
          ) : (
            allItems.map((item) => (
              <div key={item.data._id}>
                {item.type === 'recipe' ? (
                  <RecipeCard recipe={item.data} />
                ) : (
                  <BlogCard blog={item.data} />
                )}
              </div>
            ))
          )
        ) : type === 'recipes' ? (
          recipes.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No recipes available yet
            </div>
          ) : (
            recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))
          )
        ) : (
          blogs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No blogs available yet
            </div>
          ) : (
            blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)
          )
        )}
      </div>
    </div>
  );
};

export default Feed;

