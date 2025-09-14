import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'LED Headlight', price: 1200, image: 'assets/img/led1.jpg' },
  { id: 2, name: 'Car Interio Light', price: 450, image: 'assets/img/interior1.jpg' },
  { id: 3, name: 'Fog Light', price: 800, image: 'assets/img/fog1.jpg' },
];

@Injectable({
  providedIn: 'root',
})
export class MockDataService {
  getProducts(): Observable<Product[]> {
    return of(MOCK_PRODUCTS);
  }
}
