import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../data-type';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { fas, faTrash } from '@fortawesome/free-solid-svg-icons';
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { faEdit } from '@fortawesome/free-solid-svg-icons';
import { FormsModule } from '@angular/forms';
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons/faInfoCircle';
import { RouterLink } from '@angular/router';
import { ProductDetailsComponent } from '../product-details/product-details.component';
@Component({
  selector: 'app-seller-home',
  imports: [CommonModule, FontAwesomeModule, FormsModule, RouterLink],
  templateUrl: './seller-home.component.html',
  styleUrl: './seller-home.component.css'
})
export class SellerHomeComponent implements OnInit {

  productData: Product[] = [];
  showProducts = false;
  deleteIcon = faTrash;

  editIcon = faEdit;
  selectedProduct: Product = {
    name: '',
    category: '',
    price: 0,
    description: '',
    imageurl: '',
    id: ''
  };

  constructor(private product: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(){
    this.product.productList().subscribe((result) => {
      console.warn(result);
      this.productData = result;
    });
  }

  deleteProduct(id: string){
    console.warn("test id", id);
    if(confirm("Are you sure you want to delete this product?")){
    this.product.deleteProduct(id).subscribe(() => {
        this.productData = this.productData?.filter((item) => item.id !== id);
      });
    }
  }

  editProduct(item: Product){
    this.selectedProduct = { ...item };
  }

  updateProduct(){
    if(this.selectedProduct){
      console.warn("update=ing product", this.selectedProduct);
      this.product.updateProduct(this.selectedProduct).subscribe((updatedProduct) => {
          console.warn("Product updated", updatedProduct);

          const index = this.productData.findIndex((prod) => prod.id === this.selectedProduct?.id);

          if(index !== -1){
            this.productData[index] = updatedProduct;
          }

          alert("Product updated successfully");
      });

    }
  }

}
