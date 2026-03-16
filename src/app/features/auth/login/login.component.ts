import { AuthService } from './../../../core/services/auth.service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(
    private _authService: AuthService,
    private _router: Router,
  ) {}

  login() {
    let data = {
      email: this.email,
      password: this.password,
    };

    this._authService.login(data).subscribe((res: any) => {
      localStorage.setItem('token', res.data);

      this._router.navigateByUrl('/products').then(() => {
        window.location.reload();
      });
    });
  }
}
