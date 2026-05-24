import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBedPulse, faBook, faCarrot, faCartPlus, faCouch, faFaceRollingEyes, faGamepad, faHeadphones, faHeart, faHouse, faMattressPillow, faShirt, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { faHome } from '@fortawesome/free-solid-svg-icons/faHome';
import { Product } from '../../data-type';
import { ProductService } from '../../services/product.service';
import { faShoppingBag } from '@fortawesome/free-solid-svg-icons/faShoppingBag';
import { faEye } from '@fortawesome/free-solid-svg-icons/faEye';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [FontAwesomeModule, CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  trendyProducts: undefined | Product[];

  // categories icons
  electronics = faHeadphones;
  fashion = faShirt;
  home = faCouch;
  books = faBook;
  toys = faGamepad;
  grocery = faCarrot;

  heart = faHeart;  // <-- Added heart icon
  cart = faShoppingBag;  // <-- Added cart-plus icon
  view = faEye

  constructor(private products: ProductService){}

  ngOnInit(): void{
    this.products.trendyProducts().subscribe((data) => {
      this.trendyProducts = data;
    });
  }
  // Variable to hold the icon color
  toggleWishlist(product: any): void {
    product.isWishlisted = !product.isWishlisted;
  }


}
