'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserRole } from '@/lib/roles';

interface SidebarProps {
  role: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const pathname = usePathname();

  const getRoleRoute = (userRole: UserRole): string => {
    const routes: Record<UserRole, string> = {
      customer: '/customer/dashboard',
      creator: '/creator/dashboard',
      restaurant: '/restaurant/dashboard',
      delivery: '/delivery/dashboard',
      admin: '/admin/dashboard',
    };
    return routes[userRole] || '/customer/dashboard';
  };

  const menuItems = [
    {
      label: 'Dashboard',
      href: getRoleRoute(role),
      icon: '📊',
    },
  ];

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen">
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Menu</h2>
        <nav>
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    pathname === item.href
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;

