import { create } from 'zustand';
import { User } from '@domain/entities/User';
import { ServiceRequest } from '@domain/entities/ServiceRequest';
import { Offer } from '@domain/entities/Offer';

interface AppState {
  currentUser: User | null;
  users: User[];
  requests: ServiceRequest[];
  offers: Offer[];
  isAuthenticated: boolean;
  
  setCurrentUser: (user: User | null) => void;
  setUsers: (users: User[]) => void;
  setRequests: (requests: ServiceRequest[]) => void;
  setOffers: (offers: Offer[]) => void;
  login: (user: User) => void;
  logout: () => void;
  addRequest: (request: ServiceRequest) => void;
  updateRequest: (id: string, request: Partial<ServiceRequest>) => void;
  addOffer: (offer: Offer) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: null,
  users: [],
  requests: [],
  offers: [],
  isAuthenticated: false,

  setCurrentUser: (user) => set({ currentUser: user, isAuthenticated: !!user }),
  setUsers: (users) => set({ users }),
  setRequests: (requests) => set({ requests }),
  setOffers: (offers) => set({ offers }),
  login: (user) => set({ currentUser: user, isAuthenticated: true }),
  logout: () => set({ currentUser: null, isAuthenticated: false }),
  addRequest: (request) => set((state) => ({ requests: [...state.requests, request] })),
  updateRequest: (id, updatedRequest) => set((state) => ({
    requests: state.requests.map(r => r.id === id ? { ...r, ...updatedRequest } : r),
  })),
  addOffer: (offer) => set((state) => ({ offers: [...state.offers, offer] })),
}));