import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  cartService = inject(CartService);
  giftMessage = '';

  closeCart() {
    this.cartService.closeDrawer();
  }

  removeItem(flowerId: string) {
    this.cartService.removeFromCart(flowerId);
  }

  checkout() {
    console.log('Proceeding to checkout with gift message:', this.giftMessage);
    alert('Checkout functionality coming soon!');
  }
}
