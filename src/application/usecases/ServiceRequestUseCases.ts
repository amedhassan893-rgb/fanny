import { ServiceRequest, CreateServiceRequestDTO } from '@domain/entities/ServiceRequest';

export class ServiceRequestUseCases {
  async getAllRequests(): Promise<ServiceRequest[]> {
    return [];
  }

  async getRequestById(id: string): Promise<ServiceRequest | null> {
    return null;
  }

  async getCustomerRequests(customerId: string): Promise<ServiceRequest[]> {
    return [];
  }

  async getNearbyRequests(lat: number, lng: number, radiusKm = 10): Promise<ServiceRequest[]> {
    return [];
  }

  async createRequest(data: CreateServiceRequestDTO, customerId: string, customerName: string): Promise<ServiceRequest> {
    return {
      id: '1',
      ...data,
      customerId,
      customerName,
      status: 'pending',
      createdAt: new Date(),
    };
  }

  async updateRequestStatus(id: string, status: ServiceRequest['status']): Promise<ServiceRequest> {
    return { id, status } as ServiceRequest;
  }
}