import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Flower } from '../../services/flower.service';
import { CartService } from '../../services/cart.service';
import { HighlightDirective } from '../../directives/highlight.directive';
import { ButtonRippleDirective } from '../../directives/button-ripple.directive';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, HighlightDirective, ButtonRippleDirective],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input({ required: true }) flower!: Flower;
  
  private cartService = inject(CartService);

  get isInCart(): boolean {
    return this.cartService.isInCart(this.flower.id);
  }

  addToCart() {
    this.cartService.addToCart(this.flower);
  }
}


