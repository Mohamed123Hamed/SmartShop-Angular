import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NgIf } from '@angular/common';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,NgIf],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  loggedIn = false;
  isAdmin = false;

  constructor(private authService: AuthService, private router: Router) {}

    ngOnInit() {

    const token = localStorage.getItem("token");

    if(token){
      this.loggedIn = true;

      const decoded:any = jwtDecode(token);

      if(decoded.IsAdmin === "True"){
        this.isAdmin = true;
      }
    }

    this.authService.authStatus.subscribe(status => {
      this.loggedIn = status;
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.loggedIn = false;
    this.isAdmin = false;
    this.router.navigateByUrl('/login');
    this.authService.updateAuthStatus(false);
  }



  
}
