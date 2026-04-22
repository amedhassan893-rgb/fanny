import { ServiceRequest, CreateServiceRequestDTO } from '@domain/entities/ServiceRequest';
import { IServiceRequestRepository } from '@domain/interfaces/IServiceRequestRepository';
import { mockRequests } from '../data/mockData';

export class MockServiceRequestRepository implements IServiceRequestRepository {
  private requests: ServiceRequest[] = [...mockRequests];

  async getById(id: string): Promise<ServiceRequest | null> {
    return this.requests.find(r => r.id === id) || null;
  }

  async getByCustomerId(customerId: string): Promise<ServiceRequest[]> {
    return this.requests.filter(r => r.customerId === customerId);
  }

  async getAll(): Promise<ServiceRequest[]> {
    return this.requests;
  }

  async getNearbyRequests(lat: number, lng: number, radiusKm: number): Promise<ServiceRequest[]> {
    return this.requests.filter(r => {
      const distance = Math.sqrt(
        Math.pow(r.location.lat - lat, 2) + Math.pow(r.location.lng - lng, 2)
      ) * 111;
      return distance <= radiusKm;
    });
  }

  async create(data: CreateServiceRequestDTO & { customerId: string; customerName: string }): Promise<ServiceRequest> {
    const newRequest: ServiceRequest = {
      ...data,
      id: String(this.requests.length + 1),
      status: 'pending',
      createdAt: new Date(),
    };
    this.requests.push(newRequest);
    return newRequest;
  }

  async updateStatus(id: string, status: ServiceRequest['status']): Promise<ServiceRequest> {
    const index = this.requests.findIndex(r => r.id === id);
    if (index === -1) throw new Error('Request not found');
    this.requests[index] = { 
      ...this.requests[index], 
      status,
      completedDate: status === 'completed' ? new Date() : undefined,
    };
    return this.requests[index];
  }

  async delete(id: string): Promise<void> {
    const index = this.requests.findIndex(r => r.id === id);
    if (index !== -1) {
      this.requests.splice(index, 1);
    }
  }
}