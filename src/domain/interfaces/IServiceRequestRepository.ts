import { ServiceRequest, CreateServiceRequestDTO } from '../entities/ServiceRequest';

export interface IServiceRequestRepository {
  getById(id: string): Promise<ServiceRequest | null>;
  getByCustomerId(customerId: string): Promise<ServiceRequest[]>;
  getAll(): Promise<ServiceRequest[]>;
  getNearbyRequests(lat: number, lng: number, radiusKm: number): Promise<ServiceRequest[]>;
  create(request: CreateServiceRequestDTO): Promise<ServiceRequest>;
  updateStatus(id: string, status: ServiceRequest['status']): Promise<ServiceRequest>;
  delete(id: string): Promise<void>;
}