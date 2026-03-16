import { Component } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { NgFor } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [NgFor],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  products: any[] = [];
  pagedProducts: any[] = [];

  productImages: string[] = [
    '/products/1.webp','/products/2.webp','/products/4.webp','/products/5.webp',
    '/products/6.webp','/products/7.webp','/products/8.webp','/products/9.webp',
    '/products/10.webp','/products/11.webp','/products/12.webp','/products/13.webp',
    '/products/14.webp','/products/15.webp','/products/16.webp','/products/17.webp',
    '/products/18.webp','/products/19.webp','/products/20.webp','/products/21.webp',
    '/products/22.webp','/products/23.webp'
  ];

  // Pagination variables
  currentPage: number = 1;
  pageSize: number = 12; // 3 صفوف × 4 أعمدة
  totalPages: number = 0;

  constructor(
    private _ProductService: ProductService,
    private _cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this._ProductService.getProducts().subscribe((res: any) => {
      this.products = res.data;
      this.totalPages = Math.ceil(this.products.length / this.pageSize);
      this.setPage(1);
    });
  }

  setPage(page: number) {
    if (page < 1) page = 1;
    if (page > this.totalPages) page = this.totalPages;
    this.currentPage = page;

    const startIndex = (page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedProducts = this.products.slice(startIndex, endIndex);
  }

  nextPage() {
    this.setPage(this.currentPage + 1);
  }

  prevPage() {
    this.setPage(this.currentPage - 1);
  }

  goToDetails(product: any) {
    this.router.navigate(['/product', product.id]);
  }

  addToCart(product: any) {
    this._cartService.addToCart(product);
    alert("Added To Cart");
  }

}