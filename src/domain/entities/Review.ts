export interface Review {
  id: string;
  requestId: string;
  technicianId: string;
  customerId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
}