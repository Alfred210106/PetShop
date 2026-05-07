import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './cart.html',
  styleUrl: './cart.css'
})

export class Cart {

  cartItems:any[] = [];

  total = 0;

  constructor(){

    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');

    this.calculateTotal();

  }

  calculateTotal(){

    this.total = this.cartItems.reduce(

      (sum,item) => sum + item.price,

      0

    );

  }

  removeItem(index:number){

    this.cartItems.splice(index,1);

    localStorage.setItem(

      'cart',

      JSON.stringify(this.cartItems)

    );

    this.calculateTotal();

  }

}