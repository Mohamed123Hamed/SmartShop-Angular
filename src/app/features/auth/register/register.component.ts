import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  firstName = '';
  lastName = '';
  userName = '';
  email = '';
  phoneNumber = '';
  password = '';
  confirmPassword = '';

  constructor(
    private _authService: AuthService,
    private _router: Router,
  ) {}

  register() {
    let data = {
      firstName: this.firstName,
      lastName: this.lastName,
      userName: this.userName,
      email: this.email,
      password: this.password,
      confirmPassword: this.confirmPassword,
      phoneNumber: this.phoneNumber,
      isActive: true,
    };

    this._authService.register(data).subscribe({
      next: (res) => {
        alert('Account Created');

        this._router.navigateByUrl('/login');
      },

      error: (err) => {
        alert(err.error.message);
      },
    });
  }
}
