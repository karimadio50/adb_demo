import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/user.model';
import { MOCK_USER } from '../../data/mock-data';

const DEMO_CREDENTIALS = [
  { email: 'aminata.kone@gmail.com', password: 'demo1234', userId: 'user-001' },
  { email: 'demo@adbservices.ci', password: 'adb2026', userId: 'user-001' },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(this.loadFromSession());
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly user = computed(() => this.currentUser());

  login(email: string, password: string): { success: boolean; message: string } {
    const cred = DEMO_CREDENTIALS.find(c => c.email === email && c.password === password);
    if (!cred) return { success: false, message: 'Email ou mot de passe incorrect.' };
    this.currentUser.set(MOCK_USER);
    this.saveToSession(MOCK_USER);
    return { success: true, message: 'Connexion réussie !' };
  }

  register(firstName: string, lastName: string, email: string, phone: string, password: string): { success: boolean; message: string } {
    // Simulate registration — always succeeds with demo data
    const newUser: User = {
      ...MOCK_USER,
      id: 'user-new',
      firstName,
      lastName,
      email,
      phone,
      loyaltyPoints: 0,
      loyaltyTransactions: [],
      wishlistIds: [],
      orderIds: [],
      createdAt: new Date().toISOString(),
    };
    this.currentUser.set(newUser);
    this.saveToSession(newUser);
    return { success: true, message: 'Compte créé avec succès ! Bienvenue chez ADB Services.' };
  }

  logout(): void {
    this.currentUser.set(null);
    sessionStorage.removeItem('adb_user');
  }

  updateUser(updates: Partial<User>): void {
    const user = this.currentUser();
    if (user) {
      const updated = { ...user, ...updates };
      this.currentUser.set(updated);
      this.saveToSession(updated);
    }
  }

  addLoyaltyPoints(points: number, description: string): void {
    const user = this.currentUser();
    if (user) {
      const updated: User = {
        ...user,
        loyaltyPoints: user.loyaltyPoints + points,
        loyaltyTransactions: [
          { date: new Date().toLocaleDateString('fr-FR'), description, points, type: 'earned' },
          ...user.loyaltyTransactions,
        ],
      };
      this.currentUser.set(updated);
      this.saveToSession(updated);
    }
  }

  private saveToSession(user: User): void {
    try { sessionStorage.setItem('adb_user', JSON.stringify(user)); } catch {}
  }

  private loadFromSession(): User | null {
    try {
      const data = sessionStorage.getItem('adb_user');
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  }
}
