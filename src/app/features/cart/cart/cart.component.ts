import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  cart: any[] = [];
  total = 0;

  constructor(private _cartService: CartService) {}

  ngOnInit() {
    this.cart = this._cartService.getCart();

    this.total = this._cartService.getTotal();
  }

  remove(id: any) {
    this._cartService.removeFromCart(id);

    this.cart = this._cartService.getCart();

    this.total = this._cartService.getTotal();
  }

  increase(item: any) {
    this._cartService.increaseQuantity(item);

    this.total = this._cartService.getTotal();
  }

  decrease(item: any) {
    this._cartService.decreaseQuantity(item);

    this.total = this._cartService.getTotal();
  }
}
