import { Component } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user',
  imports: [NgClass,NgFor],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {

    users: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<any>('https://localhost:7069/api/Users')
      .subscribe(res => {
        this.users = res.data;
      });
  }

  toggleAdmin(user: any) {
    this.http.post('https://localhost:7069/api/Users/toggle-admin', { email: user.email })
      .subscribe((res:any) => {
        user.isAdmin = !user.isAdmin;
      }, err => {
        alert('Error changing admin status');
      });
  }
}
