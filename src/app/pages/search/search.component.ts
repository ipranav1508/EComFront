import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../data-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search',
  imports: [CommonModule, RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {

  searchResult: Product[] = [];  // Initialize with an empty array
  isLoading: boolean = true;      // A flag to show loading state
  errorMessage: string | null = null;  // Error handling (if needed)

  constructor(private activeRoute: ActivatedRoute, private productService: ProductService) {}

  ngOnInit(): void {
    let query = this.activeRoute.snapshot.paramMap.get('query');
    console.warn(query);

    // Check if query exists
    if (query) {
      this.productService.searchProducts(query).subscribe({
        next: (result) => {
          this.searchResult = result;
          this.isLoading = false;  // Stop loading once results are fetched
        },
        error: (err) => {
          this.errorMessage = 'An error occurred while fetching the search results.';
          this.isLoading = false;  // Stop loading on error
        }
      });
    } else {
      this.isLoading = false;  // Stop loading if there's no query
    }
  }
}
