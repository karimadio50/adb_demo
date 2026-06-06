export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  zone: string;
  isDefault: boolean;
}

export interface LoyaltyTransaction {
  date: string;
  description: string;
  points: number;
  type: 'earned' | 'spent';
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role?: 'admin' | 'customer';
  avatar?: string;
  addresses: Address[];
  loyaltyPoints: number;
  loyaltyTransactions: LoyaltyTransaction[];
  createdAt: string;
  wishlistIds: string[];
  orderIds: string[];
}
