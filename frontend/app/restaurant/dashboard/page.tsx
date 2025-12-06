'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import RoleGuard from '@/components/RoleGuard';
import Feed from '@/components/Feed';
import RecipeUploadModal from '@/components/RecipeUploadModal';
import BlogUploadModal from '@/components/BlogUploadModal';
import StoryUploadModal from '@/components/StoryUploadModal';
import Button from '@/components/Button';
import axiosClient from '@/lib/axiosClient';
import { User } from '@/lib/auth';

const RestaurantDashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axiosClient.get('/auth/me');
        setUser(response.data.user);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <RoleGuard allowedRoles={['restaurant']}>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
          <Sidebar role="restaurant" />
          <main className="flex-1 p-4 md:p-8">
            {/* Action Buttons */}
            <div className="mb-6 flex flex-wrap gap-3">
              <Button onClick={() => setShowStoryModal(true)}>
                📸 Add Story
              </Button>
              <Button onClick={() => setShowRecipeModal(true)}>
                🍳 Share Recipe
              </Button>
              <Button onClick={() => setShowBlogModal(true)}>
                ✍️ Write Blog
              </Button>
            </div>

            {/* Feed */}
            <Feed key={refreshKey} type="all" userId={user?.id} />

            {/* Modals */}
            <StoryUploadModal
              isOpen={showStoryModal}
              onClose={() => setShowStoryModal(false)}
              onSuccess={handleRefresh}
            />
            <RecipeUploadModal
              isOpen={showRecipeModal}
              onClose={() => setShowRecipeModal(false)}
              onSuccess={handleRefresh}
            />
            <BlogUploadModal
              isOpen={showBlogModal}
              onClose={() => setShowBlogModal(false)}
              onSuccess={handleRefresh}
            />
          </main>
        </div>
      </div>
    </RoleGuard>
  );
};

export default RestaurantDashboard;


