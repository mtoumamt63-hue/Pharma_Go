export type UserRole = 'client' | 'pharmacy' | 'delivery';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
}

export interface Delivery {
  id: string;
  clientName: string;
  clientPhone: string;
  address: string;
  status: 'pending' | 'inProgress' | 'completed' | 'cancelled';
  createdAt: Date;
  estimatedTime?: string;
  notes?: string;
  pharmacyName: string;
  totalAmount: number;
}

export interface DeliveryStats {
  today: number;
  inProgress: number;
  completed: number;
  totalEarnings: number;
}

export interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  image: string;
  role: UserRole;
}
