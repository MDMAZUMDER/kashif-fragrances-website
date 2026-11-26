export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Store Manager' | 'Order Specialist' | 'Catalog Editor';
  avatarInitials: string;
  lastLogin: string;
}

export interface AdminActivityLog {
  id: string;
  adminName: string;
  adminEmail: string;
  action: string;
  category: 'Products' | 'Orders' | 'Inventory' | 'Reviews' | 'Coupons' | 'Settings' | 'Auth';
  target: string;
  timestamp: string;
  details?: string;
}

export type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'order-detail'
  | 'products'
  | 'product-edit'
  | 'inventory'
  | 'categories'
  | 'customers'
  | 'reviews'
  | 'coupons'
  | 'settings'
  | 'audit-logs';
