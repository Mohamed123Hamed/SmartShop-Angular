import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private baseUrl = environment.apiUrl;
  constructor(private _http:HttpClient) {}

createOrder(order: any) {
  const token = localStorage.getItem('token'); 
  if (!token) return;

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  return this._http.post(this.baseUrl + '/order', order, { headers });
}

    getMyOrders(){
    return this._http.get(this.baseUrl + '/order/my-orders');
  }

}
