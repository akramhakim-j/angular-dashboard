import { Inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { AuthApiService } from './services/auth-api.service';
import { TokenStorageService } from './services/token-storage.service';
import { LoginRequest, LoginResponse } from './models/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(
    private router: Router,
    @Inject(AuthApiService) private authApi: AuthApiService,
    private tokenStorage: TokenStorageService
  ) {}

  isAuthenticated(): boolean {
    return this.tokenStorage.hasToken();
  }

  login(username: string, password: string): Observable<boolean> {
    const payload: LoginRequest = { username, password };

    return this.authApi.login(payload).pipe(
      map(response => {
        const token = this.extractToken(response);

        if (token) {
          this.tokenStorage.saveToken(token);
          return true;
        }

        return false;
      }),
      catchError(error => {
        console.error('Login request failed:', error);
        return of(false);
      })
    );
  }

  private extractToken(response: LoginResponse | string | any): string | null {
    if (typeof response === 'string') {
      return response;
    }

    return (
      response?.token ||
      response?.accessToken ||
      response?.data?.token ||
      response?.data?.accessToken ||
      null
    );
  }

  logout(): void {
    this.tokenStorage.clear();
    this.router.navigate(['/sign-in']);
  }
}
