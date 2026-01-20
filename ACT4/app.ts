import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Employee } from './employee';
import { ProductsService, Product } from './products.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-share-data');

  public employees: any[] = [];
  public products: Product[] = [];

  constructor(
    private employeeService: Employee,
    private productsService: ProductsService
  ) {
    this.employees = this.employeeService.getEmployees();
    this.products = this.productsService.getProducts();
  }
}
