import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  imports: [NgIf],
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {

  product: any;
productImages: string[] = [
'/products/1.webp',
'/products/2.webp',
'/products/4.webp',
'/products/5.webp',
'/products/6.webp',
'/products/7.webp',
'/products/8.webp',
'/products/9.webp',
'/products/10.webp',
'/products/11.webp',
'/products/12.webp',
'/products/13.webp',
'/products/14.webp',
'/products/15.webp',
'/products/16.webp',
'/products/17.webp',
'/products/18.webp',
'/products/19.webp',
'/products/20.webp',
'/products/21.webp',
'/products/22.webp',
'/products/23.webp'
];

  selectedImage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');
    if(productId){
      this.productService.getProductById(productId).subscribe((res:any)=>{
        this.product = res.data;
        console.log(res.data);
        
        this.selectedImage = this.productImages[0];
      });
    }
  }

  selectImage(img: string){
    this.selectedImage = img;
  }

  addToCart(product: any){
    this.cartService.addToCart(product);
    alert("Added To Cart");
  }

  goBack(){
    this.router.navigate(['/products']);
  }
}