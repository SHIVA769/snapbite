export type UserRole = 'customer' | 'creator' | 'restaurant' | 'delivery' | 'admin';

export const ROLES = {
  CUSTOMER: 'customer' as UserRole,
  CREATOR: 'creator' as UserRole,
  RESTAURANT: 'restaurant' as UserRole,
  DELIVERY: 'delivery' as UserRole,
  ADMIN: 'admin' as UserRole,
};

export const ROLE_ROUTES: Record<UserRole, string> = {
  customer: '/customer/dashboard',
  creator: '/creator/dashboard',
  restaurant: '/restaurant/dashboard',
  delivery: '/delivery/dashboard',
  admin: '/admin/dashboard',
};

export const getRoleRoute = (role: UserRole): string => {
  return ROLE_ROUTES[role] || '/customer/dashboard';
};


