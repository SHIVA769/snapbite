'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import RoleGuard from '@/components/RoleGuard';
import Card from '@/components/Card';
import axiosClient from '@/lib/axiosClient';
import { User } from '@/lib/auth';

const DeliveryDashboard: React.FC = () => {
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
    <RoleGuard allowedRoles={['delivery']}>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
          <Sidebar role="delivery" />
          <main className="flex-1 p-8">
            <Card title="Delivery Dashboard">
              {isLoading ? (
                <p>Loading...</p>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700">Welcome, {user?.name}!</h3>
                    <p className="text-gray-600">Role: <span className="font-medium capitalize">{user?.role}</span></p>
                  </div>
                  {user?.email && (
                    <div>
                      <p className="text-gray-600">Email: <span className="font-medium">{user.email}</span></p>
                    </div>
                  )}
                  {user?.phone && (
                    <div>
                      <p className="text-gray-600">Phone: <span className="font-medium">{user.phone}</span></p>
                    </div>
                  )}
                  <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                    <p className="text-orange-800">This is your delivery dashboard. You can view and manage delivery orders here.</p>
                  </div>
                </div>
              )}
            </Card>
          </main>
        </div>
      </div>
    </RoleGuard>
  );
};

export default DeliveryDashboard;


