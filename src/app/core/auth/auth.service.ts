import { computed, Injectable, signal } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { AuthUser, LoginRequest } from './auth.model';
import { catchError, map, Observable, tap, throwError } from 'rxjs';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // --- State ---
  private readonly _currentUser = signal<AuthUser | null>(this.loadUser());
  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this._currentUser() !== null);
  readonly isAdmin = computed(() => this._currentUser()?.role === 'admin');

  constructor(
    private readonly api: ApiService,
    private readonly router: Router,
  ) {}

  login(request: LoginRequest): Observable<AuthUser> {
    // json-server doesn't have a real login endpoint,
    // so we query the auth collection and simulate a response
    return this.api
      .get<AuthUser[]>('auth', {
        email: request.email,
        password: request.password,
      })
      .pipe(
        map((users) => {
          if (!users.length) throw new Error('Invalid credentials');
          const user = users[0];
          const authUser: AuthUser = { ...user, token: this.generateFakeJwt(user) };
          return authUser;
        }),
        tap((user) => this.persistUser(user)),
        catchError((err) => throwError(() => err)),
      );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  // --- Private helpers ---
  private persistUser(user: AuthUser): void {
    localStorage.setItem(TOKEN_KEY, user.token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this._currentUser.set(user);
  }

  private loadUser(): AuthUser | null {
    const userjson = localStorage.getItem(USER_KEY);
    return userjson ? (JSON.parse(userjson) as AuthUser) : null;
  }

  private generateFakeJwt(user: AuthUser): string {
    const payload = btoa(JSON.stringify(user));
    return `header.${payload}.signature`;
  }
}
