import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { LogIn, SignUp } from '../data-type';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class SellerService {

  private apiUrl = 'https://localhost:7268/api/sellers';
  isSellerLoggedIn = new BehaviorSubject<boolean>(false);
  isLoginError = new EventEmitter<boolean>(false);

  constructor(private http: HttpClient, private router: Router) {}

  userSignUp(data: SignUp) {
    this.http
      .post(`${this.apiUrl}/CreateSeller`, data, { observe: 'response' })
      .subscribe((result) => {
        console.warn(result)
        if(result){

          localStorage.setItem('seller', JSON.stringify(result.body));
          this.router.navigate(['seller-home']);
        }
      });
  }

  userLogIn(data: LogIn) {

  this.http
    .post(
      `${this.apiUrl}/LoginSeller`,
      data,
      { observe: 'response' }
    )
    .subscribe({

      next: (result: any) => {

        console.warn(result);

        if (result.body) {

          localStorage.setItem(
            'seller',
            JSON.stringify(result.body)
          );

          this.isSellerLoggedIn.next(true);

          this.router.navigate(['seller-home']);
        }
      },

      error: (error) => {

        console.error(error);

        this.isLoginError.emit(true);
      }
    });
}

  reloadSeller() {
    if (localStorage.getItem('seller')) {
      this.isSellerLoggedIn.next(true);
      this.router.navigate(['seller-home']);
    }
  }
}
