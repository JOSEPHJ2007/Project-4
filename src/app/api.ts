import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Api {
  private baseUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<any[]>(this.baseUrl);
  }

  getSingleProduct(id: string | number) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }
}
