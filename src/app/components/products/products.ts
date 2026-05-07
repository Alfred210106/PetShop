import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,

  imports: [
    CommonModule,
    RouterModule
  ],

  templateUrl: './products.html',
  styleUrl: './products.css'
})

export class Products {

  products = [

    {
      id:1,
      name: 'Premium Dog Food',
      price: 120,
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=600&auto=format&fit=crop',
      description: 'Healthy food for strong dogs'
    },

    {
      id:2,
      name: 'Cat Food Deluxe',
      price: 95,
      image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=600&auto=format&fit=crop',
      description: 'Nutritious food for cats'
    },

    {
      id:3,
      name: 'Bird Food Mix',
      price: 70,
      image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=600&auto=format&fit=crop',
      description: 'Seeds and vitamins for birds'
    },

    {
      id:4,
      name: 'Fish Food',
      price: 40,
      image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=600&auto=format&fit=crop',
      description: 'Special food for aquarium fish'
    }

    

  ];

  addToCart(product:any){

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    cart.push(product);

    localStorage.setItem('cart', JSON.stringify(cart));

    alert('Producto agregado al carrito');

  }

  deleteProduct(index:number){

    this.products.splice(index,1);

  }

}