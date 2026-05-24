import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../data-type';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, CommonModule, RouterLink, FormsModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  constructor(private activeRoute: ActivatedRoute, private product: ProductService){}
  productData: undefined | Product;
  similarProducts: Product[] = [];
  quantity: number = 1;

  ngOnInit(): void {
      let productId = this.activeRoute.snapshot.paramMap.get('productId');
      console.warn(productId);
      productId && this.product.getProduct(productId).subscribe((result) => {
        console.warn(result);
        this.productData = result;
      })

  }

  incrementQuantity(): void {
    if(this.quantity < 50){ // Assuming a max quantity of 10
      this.quantity++;
    }
    else if(this.quantity >= 50){
      alert("You can only add up to 50 items to the cart.");
    }
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
}
