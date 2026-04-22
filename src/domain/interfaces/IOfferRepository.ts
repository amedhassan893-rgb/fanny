import { Offer, CreateOfferDTO } from '../entities/Offer';

export interface IOfferRepository {
  getById(id: string): Promise<Offer | null>;
  getByRequestId(requestId: string): Promise<Offer[]>;
  getByTechnicianId(technicianId: string): Promise<Offer[]>;
  create(offer: CreateOfferDTO): Promise<Offer>;
  updateStatus(id: string, status: Offer['status']): Promise<Offer>;
  delete(id: string): Promise<void>;
}