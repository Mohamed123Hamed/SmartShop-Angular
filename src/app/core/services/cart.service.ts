import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartKey = 'cart';
  private cartSubject = new BehaviorSubject<any[]>(this.getCartFromStorage());
  cart$ = this.cartSubject.asObservable();

  constructor() {}

  private getCartFromStorage(): any[] {
    const cart = localStorage.getItem(this.cartKey);
    return cart ? JSON.parse(cart) : [];
  }

  private saveCart(cart: any[]) {
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
    this.cartSubject.next(cart); 
  }

  getCart(): any[] {
    return this.cartSubject.value;
  }

  addToCart(product: any) {
    const cart = [...this.getCart()];
    const item = cart.find(x => x.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }

    this.saveCart(cart);
  }

  removeFromCart(id: any) {
    const cart = this.getCart().filter(x => x.id !== id);
    this.saveCart(cart);
  }

  increaseQuantity(item: any) {
    const cart = [...this.getCart()];
    const cartItem = cart.find(x => x.id === item.id);
    if (cartItem) {
      cartItem.quantity++;
      this.saveCart(cart);
    }
  }

  decreaseQuantity(item: any) {
    const cart = [...this.getCart()];
    const cartItem = cart.find(x => x.id === item.id);
    if (cartItem && cartItem.quantity > 1) {
      cartItem.quantity--;
      this.saveCart(cart);
    }
  }

  getTotal(): number {
    return this.getCart().reduce((x, y) => x + y.price * y.quantity, 0);
  }

  clearCart() {
    this.saveCart([]);
  }
  
}