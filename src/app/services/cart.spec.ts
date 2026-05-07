import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class CartService {

  cartCount = new BehaviorSubject<number>(0);

  constructor(){

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    this.cartCount.next(cart.length);

  }

  updateCartCount(){

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    this.cartCount.next(cart.length);

  }

}