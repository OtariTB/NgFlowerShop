import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<User | null>(null);
  private isAuthenticated = signal<boolean>(false);
  private authModalOpen = signal<boolean>(false);
  private authModalMode = signal<'signin' | 'reset'>('signin');

  readonly user = this.currentUser.asReadonly();
  readonly authenticated = this.isAuthenticated.asReadonly();
  readonly showAuthModal = this.authModalOpen.asReadonly();
  readonly authMode = this.authModalMode.asReadonly();

  constructor(private router: Router) {
    this.checkStoredAuth();
  }

  private checkStoredAuth(): void {
    const storedUser = localStorage.getItem('flowershop_user');
    if (storedUser) {
      this.currentUser.set(JSON.parse(storedUser));
      this.isAuthenticated.set(true);
    }
  }

  openAuthModal(): void {
    this.authModalMode.set('signin');
    this.authModalOpen.set(true);
  }

  openResetPasswordModal(): void {
    this.authModalMode.set('reset');
    this.authModalOpen.set(true);
  }

  closeAuthModal(): void {
    this.authModalOpen.set(false);
    this.authModalMode.set('signin');
  }

  login(email: string, password: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate authentication
        if (email && password.length >= 6) {
          const user: User = {
            id: crypto.randomUUID(),
            email: email,
            name: email.split('@')[0],
          };
          this.currentUser.set(user);
          this.isAuthenticated.set(true);
          localStorage.setItem('flowershop_user', JSON.stringify(user));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 800);
    });
  }

  register(name: string, email: string, password: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (name && email && password.length >= 6) {
          const user: User = {
            id: crypto.randomUUID(),
            email: email,
            name: name,
          };
          this.currentUser.set(user);
          this.isAuthenticated.set(true);
          localStorage.setItem('flowershop_user', JSON.stringify(user));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 800);
    });
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    localStorage.removeItem('flowershop_user');
    this.router.navigate(['/']);
  }
}


