import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { throwError, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmLoginErrorComponent } from 'app/shared/confirm-login-error/confirm-login-error.component';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = environment.apiUrl;
  public isAuthenticated = false;

  constructor(private http: HttpClient, private router: Router, public dialog: MatDialog) {
    this.isAuthenticated = this.hasValidSession();
  }

  openDialogCredenciales(message: string = 'Credenciales incorrectas, por favor validar.'): void {
    this.dialog.open(ConfirmLoginErrorComponent, {
      data: message
    });
  }

  hasValidSession(): boolean {
    const jwt = localStorage.getItem('jwt');
    const userId = localStorage.getItem('userId');
    const rolId = localStorage.getItem('rolId');
    return Boolean(jwt && userId && rolId);
  }

  private persistSession(response: any): void {
    localStorage.setItem('jwt', response.jwt);
    localStorage.setItem('userId', response.usuario.id);
    localStorage.setItem('rolId', response.usuario.roles[0].id);
    this.isAuthenticated = true;
  }

  logout(showMessage: boolean = false): void {
    localStorage.removeItem('jwt');
    localStorage.removeItem('userId');
    localStorage.removeItem('rolId');
    this.isAuthenticated = false;
    this.router.navigate(['/login']);

    if (showMessage) {
      this.openDialogCredenciales('Tu sesión finalizó. Inicia sesión nuevamente.');
    }
  }

  login(username: string, password: string) {
    return this.http.post<any>(`${this.baseUrl}/login`, { username, password }).pipe(
      map(response => {
        if (response.code === '401' || !response.jwt || !response.usuario || !response.usuario.roles?.length) {
          this.isAuthenticated = false;
          this.openDialogCredenciales();
          return this.isAuthenticated;
        }

        this.persistSession(response);
        this.router.navigate(['/dashboard']);
        return this.isAuthenticated;
      }),
      catchError(error => {
        if (error.status === 401) {
          this.isAuthenticated = false;
          this.openDialogCredenciales();
          return of(this.isAuthenticated);
        }

        if (error.status === 0) {
          this.openDialogCredenciales('No fue posible conectar con el servidor. Intenta nuevamente.');
          return of(false);
        }

        return throwError(error);
      })
    );
  }
}
