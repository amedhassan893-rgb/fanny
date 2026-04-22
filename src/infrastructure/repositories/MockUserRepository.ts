import { User } from '@domain/entities/User';
import { IUserRepository } from '@domain/interfaces/IUserRepository';
import { mockUsers } from '../data/mockData';

export class MockUserRepository implements IUserRepository {
  private users: User[] = [...mockUsers];

  async getById(id: string): Promise<User | null> {
    return this.users.find(u => u.id === id) || null;
  }

  async getByEmail(email: string): Promise<User | null> {
    return this.users.find(u => u.email === email) || null;
  }

  async getAll(): Promise<User[]> {
    return this.users;
  }

  async create(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const newUser: User = {
      ...userData,
      id: String(this.users.length + 1),
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  async update(id: string, userData: Partial<User>): Promise<User> {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    this.users[index] = { ...this.users[index], ...userData };
    return this.users[index];
  }

  async delete(id: string): Promise<void> {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
    }
  }
}