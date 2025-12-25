import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductsService, Product } from '../../services/products.service';
import { CartService } from '../../services/cart.service';
import { Flower } from '../../services/flower.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | null>(null);
  relatedProducts = signal<Product[]>([]);
  quantity = signal(1);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productsService: ProductsService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    this.productsService.getProductById(id).subscribe({
      next: (product) => {
        this.product.set(product);
      },
      error: (error) => {
        console.error('Error loading product:', error);
      }
    });

    // Load related products (all products except current)
    this.productsService.getProducts().subscribe({
      next: (products) => {
        this.relatedProducts.set(products.filter(p => p.id !== id).slice(0, 4));
      }
    });
  }

  increaseQuantity(): void {
    this.quantity.update(q => q + 1);
  }

  decreaseQuantity(): void {
    this.quantity.update(q => q > 1 ? q - 1 : 1);
  }

  addToBasket(): void {
    const currentProduct = this.product();
    if (!currentProduct) return;

    // Convert Product to Flower format for CartService
    const flower: Flower = {
      id: currentProduct.id.toString(),
      name: currentProduct.name,
      price: currentProduct.price,
      image: currentProduct.image,
      category: currentProduct.category,
      description: currentProduct.description,
      inStock: true,
      rating: 5,
      reviews: 0
    };

    this.cartService.addToCart(flower, this.quantity());
    this.cartService.openDrawer();
  }
}
