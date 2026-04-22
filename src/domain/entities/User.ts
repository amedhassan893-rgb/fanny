export type UserRole = 'customer' | 'technician' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  createdAt?: Date;
  rating?: number;
  reviewsCount?: number;
  specialty?: string;
  bio?: string;
  address?: string;
  isVerified?: boolean;
}

export interface Customer extends User {
  role: 'customer';
}

export interface Technician extends User {
  role: 'technician';
  specialty: string;
  rating: number;
  reviewsCount: number;
  isVerified: boolean;
  completedJobs: number;
  hourlyRate?: number;
}

export interface Admin extends User {
  role: 'admin';
}