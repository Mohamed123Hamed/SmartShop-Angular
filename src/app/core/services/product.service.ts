import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

private baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) { }

  getProducts(){
    return this.http.get(this.baseUrl + '/product');
  }

  getProductById(id:string){
  return this.http.get(`${this.baseUrl}/product/${id}`);
}
}
