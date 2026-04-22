export type OfferStatus = 'pending' | 'accepted' | 'rejected' | 'expired';

export interface Offer {
  id: string;
  requestId: string;
  technicianId: string;
  technicianName: string;
  technicianAvatar?: string;
  technicianRating: number;
  price: number;
  estimatedDays: number;
  message?: string;
  status: OfferStatus;
  createdAt: Date;
}

export interface CreateOfferDTO {
  requestId: string;
  price: number;
  estimatedDays: number;
  message?: string;
}