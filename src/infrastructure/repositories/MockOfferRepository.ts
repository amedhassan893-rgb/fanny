import { Offer, CreateOfferDTO } from '@domain/entities/Offer';
import { IOfferRepository } from '@domain/interfaces/IOfferRepository';
import { mockOffers } from '../data/mockData';
import { mockUsers } from '../data/mockData';

export class MockOfferRepository implements IOfferRepository {
  private offers: Offer[] = [...mockOffers];

  async getById(id: string): Promise<Offer | null> {
    return this.offers.find(o => o.id === id) || null;
  }

  async getByRequestId(requestId: string): Promise<Offer[]> {
    return this.offers.filter(o => o.requestId === requestId);
  }

  async getByTechnicianId(technicianId: string): Promise<Offer[]> {
    return this.offers.filter(o => o.technicianId === technicianId);
  }

  async create(data: CreateOfferDTO & { 
    technicianId: string; 
    technicianName: string;
    technicianAvatar?: string;
    technicianRating?: number;
  }): Promise<Offer> {
    const technician = mockUsers.find(u => u.id === data.technicianId);
    const newOffer: Offer = {
      ...data,
      id: String(this.offers.length + 1),
      technicianAvatar: technician?.avatar,
      technicianRating: technician?.rating || 0,
      technicianName: technician?.name || data.technicianName,
      status: 'pending',
      createdAt: new Date(),
    };
    this.offers.push(newOffer);
    return newOffer;
  }

  async updateStatus(id: string, status: Offer['status']): Promise<Offer> {
    const index = this.offers.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Offer not found');
    this.offers[index] = { ...this.offers[index], status };
    return this.offers[index];
  }

  async delete(id: string): Promise<void> {
    const index = this.offers.findIndex(o => o.id === id);
    if (index !== -1) {
      this.offers.splice(index, 1);
    }
  }
}