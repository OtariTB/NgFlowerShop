import { Injectable, signal } from '@angular/core';

export interface Flower {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: 'new' | 'sale' | 'bestseller';
}

@Injectable({
  providedIn: 'root'
})
export class FlowerService {
  private flowers = signal<Flower[]>([
    {
      id: '1',
      name: 'Pink Rose Bouquet',
      price: 49.99,
      originalPrice: 69.99,
      image: 'assets/images/fresh_flower.jpg',
      category: 'Roses',
      description: 'Beautiful arrangement of fresh pink roses',
      rating: 4.8,
      reviews: 124,
      inStock: true,
      badge: 'bestseller'
    },
    {
      id: '2',
      name: 'White Lily Elegance',
      price: 59.99,
      image: 'assets/images/happines.png',
      category: 'Lilies',
      description: 'Elegant white lilies perfect for any occasion',
      rating: 4.9,
      reviews: 89,
      inStock: true,
      badge: 'new'
    },
    {
      id: '3',
      name: 'Sunflower Happiness',
      price: 39.99,
      image: 'assets/images/live_plant.png',
      category: 'Sunflowers',
      description: 'Bright sunflowers to brighten any day',
      rating: 4.7,
      reviews: 156,
      inStock: true
    },
    {
      id: '4',
      name: 'Red Romance',
      price: 79.99,
      originalPrice: 99.99,
      image: 'assets/images/flowergirl.jpg',
      category: 'Roses',
      description: 'Classic red roses for romantic occasions',
      rating: 4.9,
      reviews: 234,
      inStock: true,
      badge: 'sale'
    },
    {
      id: '5',
      name: 'Lavender Dreams',
      price: 44.99,
      image: 'assets/images/dried_plant.png',
      category: 'Lavender',
      description: 'Fragrant lavender arrangement',
      rating: 4.6,
      reviews: 67,
      inStock: true
    },
    {
      id: '6',
      name: 'Tropical Paradise',
      price: 89.99,
      image: 'assets/images/aroma_candle.png',
      category: 'Exotic',
      description: 'Exotic tropical flower arrangement',
      rating: 4.8,
      reviews: 45,
      inStock: true,
      badge: 'new'
    },
    {
      id: '7',
      name: 'Peony Perfection',
      price: 69.99,
      image: 'assets/images/storefront.png',
      category: 'Peonies',
      description: 'Lush peonies in soft pink hues',
      rating: 4.9,
      reviews: 178,
      inStock: true,
      badge: 'bestseller'
    },
    {
      id: '8',
      name: 'Spring Garden Mix',
      price: 54.99,
      originalPrice: 64.99,
      image: 'assets/images/freshener.png',
      category: 'Mixed',
      description: 'Colorful spring flower collection',
      rating: 4.7,
      reviews: 112,
      inStock: true,
      badge: 'sale'
    }
  ]);

  private categories = signal<string[]>([
    'All',
    'Roses',
    'Lilies',
    'Sunflowers',
    'Lavender',
    'Peonies',
    'Exotic',
    'Mixed'
  ]);

  readonly allFlowers = this.flowers.asReadonly();
  readonly allCategories = this.categories.asReadonly();

  getFlowerById(id: string): Flower | undefined {
    return this.flowers().find(f => f.id === id);
  }

  getFlowersByCategory(category: string): Flower[] {
    if (category === 'All') {
      return this.flowers();
    }
    return this.flowers().filter(f => f.category === category);
  }

  searchFlowers(query: string): Flower[] {
    const lowerQuery = query.toLowerCase();
    return this.flowers().filter(f => 
      f.name.toLowerCase().includes(lowerQuery) ||
      f.description.toLowerCase().includes(lowerQuery) ||
      f.category.toLowerCase().includes(lowerQuery)
    );
  }
}


