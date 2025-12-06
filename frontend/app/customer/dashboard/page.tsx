'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import RoleGuard from '@/components/RoleGuard';
import Feed from '@/components/Feed';
import axiosClient from '@/lib/axiosClient';
import { User } from '@/lib/auth';

const CustomerDashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <RoleGuard allowedRoles={['customer']}>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
          <Sidebar role="customer" />
          <main className="flex-1 p-4 md:p-8">
            {/* Welcome Header */}
            {!isLoading && user && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Welcome, {user.name}! 👋</h2>
                <p className="text-gray-600">Discover amazing recipes and food blogs</p>
              </div>
            )}

            {/* Feed */}
            <Feed type="all" />
          </main>
        </div>
      </div>
    </RoleGuard>
  );
};

export default CustomerDashboard;


