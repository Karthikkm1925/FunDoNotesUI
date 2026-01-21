import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

interface LoginResponse {
    token: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private readonly API_URL = `${environment.apiUrl}/api/auth`;

    constructor(private http: HttpClient) { }

    login(email: string, password: string): Observable<LoginResponse> {
        return this.http
            .post<LoginResponse>(`${this.API_URL}/login`, {
                email,
                password
            })
            .pipe(
                tap(res => {
                    localStorage.setItem('token', res.token);
                })
            );
    }
    register(payload: {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
    }): Observable<void> {
        return this.http.post<void>(`${this.API_URL}/register`, payload);
    }

    logout(): void {
        localStorage.removeItem('token');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }
}
