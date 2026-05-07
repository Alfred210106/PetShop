import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Shop } from './pages/shop/shop';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Login } from './components/login/login';
import { Cart } from './pages/cart/cart';

export const routes: Routes = [

    {
        path:'',
        component:Login
    },

    {
        path:'home',
        component:Home
    },

    {
        path:'shop',
        component:Shop
    },

    {
        path:'product/:id',
        component:ProductDetail
    },

    {
        path:'cart',
        component:Cart
    }

];