import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email: string;
  password: string;
  username: string;

  constructor(public authService: AuthService, public router: Router) {}

  ngOnInit() {
    if (this.authService.hasValidSession()) {
      this.router.navigate(['/dashboard']);
    }
  }

  async login(username: string, password: string) {
    try {
      await this.authService.login(username, password).toPromise();
    } catch (error) {
      console.error(error);
    }
  }
}
