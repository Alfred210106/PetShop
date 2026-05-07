import { Component } from '@angular/core';
import { Products } from '../../components/products/products';

@Component({
  selector: 'app-shop',
  standalone: true,

  imports: [
    Products
  ],

  templateUrl: './shop.html',
  styleUrl: './shop.css'
})

export class Shop {

}