import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Products } from '../../components/products/products';

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    RouterModule,
    Products
  ],

  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {

}