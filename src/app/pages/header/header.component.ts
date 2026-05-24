import { CommonModule, JsonPipe, TitleCasePipe } from '@angular/common';
import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faShop } from '@fortawesome/free-solid-svg-icons';
import { ProductService } from '../../services/product.service';
import { Product } from '../../data-type';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule, FontAwesomeModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  constructor(private route: Router, private products: ProductService) {}


  menuType: string = 'default';
  sellerName: string = '';
  siteIcon = faShop;

  filteredProducts: Product[] = [] ;
  searchQuery: string = '';

  ngOnInit(): void {
    this.route.events.subscribe((val: any) => {
      if (val.url) {
        if (localStorage.getItem('seller') && val.url.includes('seller')) {
          let sellerStore = localStorage.getItem('seller');
          let sellerData = sellerStore && JSON.parse(sellerStore)[0];
          this.sellerName = sellerData.name;
          this.menuType = 'seller';
        } else {
          this.menuType = 'default';
        }
      }
    });
  }



  logOut() {
    localStorage.removeItem('seller');
    this.route.navigate(['/']);
  }

  searchProduct(query: KeyboardEvent) {
    const element = query.target as HTMLInputElement;
    const searchQuery = element.value;

    if (searchQuery.length > 0) {
      this.products.searchProducts(searchQuery).subscribe((result) => {
         // Check if the filtered result is being logged
        if(result.length > 5){
          result.length = 5;
        } // limit the results
        this.filteredProducts = result; // Store filtered products for display
      });
    } else {
      this.filteredProducts= [];
       // Clear suggestions when query is empty
    }
  }

  submitSearch(val: string){
    console.warn(val);
    this.route.navigate([`search/${val}`])
  }

}
