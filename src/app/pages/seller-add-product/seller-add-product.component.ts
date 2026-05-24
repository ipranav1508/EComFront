import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../data-type';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';
import { Category } from '../../models/category.model';
import { ImageService } from '../../services/image.service';
import { ɵASYNC_ANIMATION_LOADING_SCHEDULER_FN } from '@angular/platform-browser/animations/async';

@Component({
  selector: 'app-seller-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seller-add-product.component.html',
  styleUrls: ['./seller-add-product.component.css'],
})
export class SellerAddProductComponent implements OnInit {

  categories: Category[] = [];
  imageUrl: string = '';


  constructor(private product: ProductService, private image: ImageService, private router: Router) {}
  ngOnInit(): void {
    this.loadCategories();
  }


  loadCategories(): void {
    this.product.getCategories().subscribe((data) => {
      console.warn(data);
      this.categories = data;
    })
  }

  onImageSelect(event: any):void{
    const file = event.target.files[0];
    if(file){
      this.image.uploadImage(file).subscribe((result) => {
        console.warn("Image uploaded Success!", result);
        this.imageUrl = `https://localhost:7067/UploadedImages/${result.fileName}`;  // Update the image URL
      })
    }
  }

  submit(data: Product) {
    if(!this.imageUrl){
      alert("Please upload an image!");
      return;
    }

    data.imageurl = this.imageUrl;

    this.product.addProduct(data).subscribe((response) => {
      if(response){
        console.warn("Produuct successfully added", response);
        alert("Product successfully added!");
        this.router.navigate(['/seller-home']);

      }
    });
  }
}
