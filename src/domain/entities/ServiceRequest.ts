export type RequestStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type ServiceCategory = 'plumbing' | 'carpentry' | 'electrical' | 'painting' | 'ac' | 'appliances' | 'other';

export interface ServiceRequest {
  id: string;
  customerId: string;
  customerName: string;
  category: ServiceCategory;
  title: string;
  description: string;
  images: string[];
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  status: RequestStatus;
  createdAt: Date;
  scheduledDate?: Date;
  completedDate?: Date;
  budget?: number;
}

export interface CreateServiceRequestDTO {
  category: ServiceCategory;
  title: string;
  description: string;
  images: string[];
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  budget?: number;
  scheduledDate?: Date;
}