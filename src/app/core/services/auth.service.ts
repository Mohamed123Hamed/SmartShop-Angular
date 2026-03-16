import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment/environment';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.post(this.baseUrl + '/users/login', data);
  }

  register(data: any) {
    return this.http.post(this.baseUrl + '/users/register', data);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private loggedIn = new BehaviorSubject<boolean>(
    !!localStorage.getItem('token'),
  );

  authStatus = this.loggedIn.asObservable();

  updateAuthStatus(status: boolean) {
    this.loggedIn.next(status);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
    this.updateAuthStatus(true);
  }

  logout() {
    localStorage.removeItem('token');
    this.updateAuthStatus(false);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
