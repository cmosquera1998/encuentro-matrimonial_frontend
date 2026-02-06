import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { throwError, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmLoginErrorComponent } from 'app/shared/confirm-login-error/confirm-login-error.component';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'https://encuentro-matrimonial-backend.herokuapp.com';
  public isAuthenticated = false;

  constructor(private http: HttpClient, private router: Router, public dialog: MatDialog) {}

  openDialogCredenciales(): void {
    this.dialog.open(ConfirmLoginErrorComponent, {
      data: ''
    });
  }

  login(username: string, password: string) {
    return this.http.post<any>(`${this.baseUrl}/login`, { username, password }).pipe(
      map(response => {
        if (response.code === '401' || !response.jwt || !response.usuario) {
          this.isAuthenticated = false;
          this.openDialogCredenciales();
          return this.isAuthenticated;
        }

        localStorage.setItem('jwt', response.jwt);
        localStorage.setItem('userId', response.usuario.id);
        localStorage.setItem('rolId', response.usuario.roles[0].id);

        this.router.navigate(['/dashboard']);
        this.isAuthenticated = true;
        return this.isAuthenticated;
      }),
      catchError(error => {
        if (error.status === 401) {
          this.isAuthenticated = false;
          this.openDialogCredenciales();
          return of(this.isAuthenticated);
        }
        return throwError(error);
      })
    );
  }
}
