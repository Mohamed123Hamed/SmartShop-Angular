import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, CommonModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  cart: any[] = [];
  address = "";

  constructor(
    private _cartService: CartService,
    private _orderService: OrderService,
    private router: Router
  ){}

  ngOnInit(){
    this.cart = this._cartService.getCart();
  }

  checkout(){
    if(!this.cart.length){
      alert('Your cart is empty!');
      return;
    }

    let items = this.cart.map(x => ({
      productId: x.id,
      quantity: x.quantity
    }));

    let data = {
      address: this.address,
      items: items
    }

    this._orderService.createOrder(data)
      ?.subscribe({
        next: (res: any) => {
          alert("Order Created Successfully");
          localStorage.removeItem("cart");

      this._cartService.clearCart();

      this.router.navigateByUrl("/my-orders");


        },
        error: (err) => {
          console.error(err);
          alert("Failed to create order. Make sure you are logged in.");
        }
      });
  }

}