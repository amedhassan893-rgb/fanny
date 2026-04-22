import { Offer, CreateOfferDTO } from '@domain/entities/Offer';

export class OfferUseCases {
  async getOffersByRequest(requestId: string): Promise<Offer[]> {
    return [];
  }

  async getTechnicianOffers(technicianId: string): Promise<Offer[]> {
    return [];
  }

  async createOffer(data: CreateOfferDTO, technicianId: string, technicianName: string, technicianAvatar?: string, technicianRating?: number): Promise<Offer> {
    return {
      id: '1',
      ...data,
      technicianId,
      technicianName,
      technicianAvatar,
      technicianRating: technicianRating || 0,
      status: 'pending',
      createdAt: new Date(),
    };
  }

  async acceptOffer(offerId: string): Promise<Offer> {
    return { id: offerId } as Offer;
  }

  async rejectOffer(offerId: string): Promise<Offer> {
    return { id: offerId } as Offer;
  }
}