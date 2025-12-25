import { Injectable, signal, computed } from '@angular/core';
import { Flower } from './flower.service';

export interface CartItem {
  flower: Flower;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<CartItem[]>([]);
  private cartDrawerOpen = signal<boolean>(false);

  readonly items = this.cartItems.asReadonly();
  readonly isDrawerOpen = this.cartDrawerOpen.asReadonly();
  
  readonly totalItems = computed(() => 
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly totalPrice = computed(() => 
    this.cartItems().reduce((sum, item) => sum + (item.flower.price * item.quantity), 0)
  );

  readonly isEmpty = computed(() => this.cartItems().length === 0);

  constructor() {
    this.loadCart();
  }

  private loadCart(): void {
    const stored = localStorage.getItem('flowershop_cart');
    if (stored) {
      this.cartItems.set(JSON.parse(stored));
    }
  }

  private saveCart(): void {
    localStorage.setItem('flowershop_cart', JSON.stringify(this.cartItems()));
  }

  addToCart(flower: Flower, quantity: number = 1): void {
    const currentItems = this.cartItems();
    const existingIndex = currentItems.findIndex(item => item.flower.id === flower.id);

    if (existingIndex >= 0) {
      const updated = [...currentItems];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity
      };
      this.cartItems.set(updated);
    } else {
      this.cartItems.set([...currentItems, { flower, quantity }]);
    }
    this.saveCart();
  }

  removeFromCart(flowerId: string): void {
    this.cartItems.set(this.cartItems().filter(item => item.flower.id !== flowerId));
    this.saveCart();
  }

  updateQuantity(flowerId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(flowerId);
      return;
    }

    const currentItems = this.cartItems();
    const index = currentItems.findIndex(item => item.flower.id === flowerId);
    
    if (index >= 0) {
      const updated = [...currentItems];
      updated[index] = { ...updated[index], quantity };
      this.cartItems.set(updated);
      this.saveCart();
    }
  }

  clearCart(): void {
    this.cartItems.set([]);
    localStorage.removeItem('flowershop_cart');
  }

  isInCart(flowerId: string): boolean {
    return this.cartItems().some(item => item.flower.id === flowerId);
  }

  openDrawer(): void {
    this.cartDrawerOpen.set(true);
  }

  closeDrawer(): void {
    this.cartDrawerOpen.set(false);
  }

  toggleDrawer(): void {
    this.cartDrawerOpen.update(state => !state);
  }
}


