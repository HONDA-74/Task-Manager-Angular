import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../types';

const SESSION_KEY = 'tm_session_user';
const API = 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  readonly currentUser = signal<User | null>(this.getUserfromSession());
  readonly isLoggedIn = computed(() => !!this.currentUser());


  private getUserfromSession(): User | null {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }

  private persistSession(user: User | null): void {
    if (user) {
      const { password, ...rest } = user;
      localStorage.setItem(SESSION_KEY, JSON.stringify(rest));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }

  login(email: string, ) {
    return this.http.get<User[]>(
      `${API}/users?email=${encodeURIComponent(email)}`
    );
  }

  validatePassword(user: User, password: string): boolean {
    return String(user.password) === String(password);
  }

  setUser(user: User): void {
    this.currentUser.set(user);
    this.persistSession(user);
  }

  signup(name: string, email: string, password: string) {
    const newUser = { name, email, password };
    return this.http.post<User>(`${API}/users`, newUser);
  }

  logout(): void {
    this.currentUser.set(null);
    this.persistSession(null);
    this.router.navigate(['/login']);
  }
}
