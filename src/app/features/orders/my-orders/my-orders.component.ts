import { Component } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-my-orders',
  imports: [NgFor],
  templateUrl: './my-orders.component.html',
  styleUrl: './my-orders.component.css'
})
export class MyOrdersComponent {
orders:any;
constructor(private _orderService:OrderService){}
ngOnInit(){

this.loadOrders();

}

loadOrders(){

this._orderService.getMyOrders()
.subscribe((res:any)=>{

this.orders = res.data;

})

}
}
