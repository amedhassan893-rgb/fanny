import { User, UserRole } from '@domain/entities/User';

export class AuthUseCases {
  async login(email: string, password: string): Promise<User | null> {
    return null;
  }

  async register(data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: UserRole;
  }): Promise<User> {
    return {
      id: '1',
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
    };
  }

  async getProfile(userId: string): Promise<User | null> {
    return null;
  }
}