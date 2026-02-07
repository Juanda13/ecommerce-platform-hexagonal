// Injectable allows this class to be injected as a dependency
import { Injectable } from '@angular/core';
// HttpClient is used to perform HTTP requests
import { HttpClient } from '@angular/common/http';
// Observable is used to handle asynchronous data streams
import { Observable } from 'rxjs';
// Product interface used for strong typing
import { Product } from '../common/product';

/**
 * Service responsible for handling product-related operations.
 * Provided in 'root' so it is available application-wide as a singleton.
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {

  /**
   * Base URL of the Product API.
   * Ideally, this value should be moved to an environment configuration file.
   */
  private apiUrl: string = 'http://localhost:8085/api/v1/admin/products';

  /**
   * Creates an instance of ProductService.
   * @param httpClient Angular HTTP client used to communicate with the backend
   */
  constructor(private httpClient: HttpClient) {}

  /**
   * Retrieves the list of products from the backend.
   * @returns Observable that emits an array of Product objects
   */
  getProducts(): Observable<Product[]> {
    return this.httpClient.get<Product[]>(this.apiUrl);
  }
}
